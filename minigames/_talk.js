/* ===== 직업 게임 시작 전 대화 장면 (공용) =====
 * 게임이 시작되기 전에 직업에 맞는 방에서 NPC와 내 캐릭터가 말풍선으로 대화한다.
 * MINIGAMES._talk.play(root, id, ctx) → Promise (대화가 끝나면 풀린다)
 * 이미 자기만의 대화 장면이 있는 게임(치과·한의사·정신과·수의사·약사·장교)은 건너뛴다. */
window.MINIGAMES=window.MINIGAMES||{};
(function(){
const OWN={t2_dent:1,t2_hanmed:1,t2_psy:1,t2_vet:1,t2_pharm:1,t2_officer:1};
/* 테마: o=실외 · w 벽 · f 바닥 · c 카운터 윗판 · cb 카운터 몸통 · sh 선반 물건 색 · sign/sub 간판 · sc 간판 글자색
   p 카운터 위 소품 · n NPC(이름·성별·옷) · me 내 직업 이름 · L 대화([0=NPC|1=나, 말]) */
const T={
c3_idcard:{o:0,w:0xd8e4ec,f:0x9aa4b4,c:0xdcc096,cb:0x8a98a0,sh:[0x3a78c8,0xf0c040,0x3aa86a,0xf4f4f4],sign:'마을 파출소',sub:'분실물 접수',sc:'#1a4a9a',p:['paper','lamp','book','paper'],n:{nm:'경찰 아저씨',male:1,top:0x3a5a9a,jacket:null,bottom:0x1a2a4a},me:'스무 살',
 L:[[0,'첫 신분증을 잃어버렸다고?'],[1,'네… 어제 받은 건데요!'],[0,'어제 간 가게부터 돌아봐.']]},
c3_movein:{o:0,w:0xf2e8d8,f:0xc8a478,c:0x9a6a44,cb:0x8a5a3a,sh:[0x6a8ad8,0xe86a8a,0xf0d060,0x6ab87a],sign:'마을 부동산',sub:'입주 축하',sc:'#a85a1a',p:['paper','lamp','book','bowl'],n:{nm:'부동산 사장님',male:0,top:0xc8a0d8,jacket:null,bottom:0x3a3a48},me:'스무 살',
 L:[[0,'자, 열쇠! 첫 자취방이지?'],[1,'네! 드디어 내 방이에요!'],[0,'어머니가 곧 오신다던데?']]},
c3_airport:{o:0,w:0xc8d8e8,f:0xd8dce4,c:0xf4f4f8,cb:0x8a98a0,sh:[0x3a78c8,0xf0c040,0xd8483a,0xf4f4f4],sign:'마을국제공항',sub:'도쿄행 출발',sc:'#1a6a8a',p:['paper','lamp','book','paper'],n:{nm:'공항 안내원',male:0,top:0x8ac8e8,jacket:null,bottom:0x2a3a5a},me:'스무 살',
 L:[[0,'첫 해외여행이세요? 설레겠어요!'],[1,'네! 그런데 뭐부터 해야 하죠?'],[0,'마을항공 카운터부터요. 게이트는 자주 바뀌니 조심!']]},
c3_market:{o:0,w:0x4a3a5a,f:0x6a5a6a,c:0xf0d8a8,cb:0xb8603a,sh:[0xe85a5a,0x4a9ae8,0xf0c040,0x5ac87a],sign:'스무 살 야시장',sub:'오늘 개장',sc:'#c83a2a',p:['bowl','lamp','bowl','book'],n:{nm:'번영회장님',male:1,top:0x8ab85a,jacket:null,bottom:0x3a322a},me:'초보 사장',
 L:[[0,'젊은 사장, 첫 장사구먼!'],[1,'네! 다 팔고 갈 거예요.'],[0,'좋지. 소나기랑 꼬치 훔치는 고양이만 조심해.']]},
c3_drive:{o:0,w:0xdce8f0,f:0x9aa4b4,c:0xdcc096,cb:0x8a98a0,sh:[0x3a78c8,0xf0c040,0xd8483a,0xf4f4f4],sign:'운전면허시험장',sub:'도로주행 접수',sc:'#1a5a9a',p:['paper','lamp','book','paper'],n:{nm:'시험 감독관',male:1,top:0xf2f2f2,jacket:null,bottom:0x2a3a5a},me:'스무 살',
 L:[[0,'도로주행 시험이죠? 신분증 확인했어요.'],[1,'네! 드디어 스무 살이거든요.'],[0,'좋아요. 벨트 매는 것부터 볼게요.']]},
c2_dinner:{o:0,w:0xf0d8b0,f:0xa87a50,c:0xc8945a,cb:0x7a4a2a,sh:[0x3a8a5a,0xd8483a,0xf0d060,0xf4f4f4],sign:'마을 숯불갈비',sub:'신입 환영 회식',sc:'#a82a1a',p:['bowl','lamp','bowl','bowl'],n:{nm:'부장님',male:1,top:0xf2f2f2,jacket:null,bottom:0x3a322a},me:'신입 사원',
 L:[[0,'자, 오늘은 자네 환영 회식이야!'],[1,'감사합니다, 부장님!'],[0,'그럼 고기는 막내가 굽는 거지? 허허.']]},
c2_copier:{o:0,w:0xd8d4c8,f:0x8a96a8,c:0xc89a62,cb:0x8a6a48,sh:[0xe84a3a,0x2a78d8,0x2a9a5a,0xf4f4f4],sign:'복사실',sub:'회의 10분 전',sc:'#b83a2a',p:['paper','lamp','book','paper'],n:{nm:'팀장님',male:1,top:0xf0e8d8,jacket:null,bottom:0x3a3a48},me:'신입 사원',
 L:[[0,'회의 10분 전이야. 자료 3부 부탁해!'],[1,'네! 금방 뽑아 오겠습니다.'],[0,'복사기가 요즘 좀 이상하던데… 힘내.']]},
c2_coffee:{o:0,w:0xe8e4da,f:0xc4ccd4,c:0xe0c8a0,cb:0x8a8a92,sh:[0x6a8ad8,0xf4f4f4,0xd8483a,0x6ab87a],sign:'마을상사',sub:'첫 출근',sc:'#8a4a1a',p:['book','lamp','bowl','book'],n:{nm:'사수 선배',male:1,top:0x8ab8e8,jacket:null,bottom:0x3a3a48},me:'신입 사원',
 L:[[0,'신입! 첫 출근 축하해.'],[1,'잘 부탁드립니다!'],[0,'그럼 첫 임무. 팀원들 커피 부탁해!']]},
c2_late:{o:0,w:0xf0dcc8,f:0xc8a478,c:0x9a6a44,cb:0x8a5a3a,sh:[0x6a8ad8,0xe86a8a,0xf0d060,0x6ab87a],sign:'면접 D-DAY',sub:'오전 9시 20분',sc:'#8a3a4a',p:['book','lamp','bowl','book'],n:{nm:'룸메이트',male:1,top:0x8ad0a8,jacket:null,bottom:0x4a5a7a},me:'취업 준비생',
 L:[[0,'면접 10시 아냐? 아직 여기 있어?'],[1,'지금 나가! 길이 안 막혀야 할 텐데.'],[0,'큰길 공사 중이래. 발밑 조심해!']]},
c2_dress:{o:0,w:0xf0dcc8,f:0xc8a478,c:0x9a6a44,cb:0x8a5a3a,sh:[0x6a8ad8,0xe86a8a,0xf0d060,0x6ab87a],sign:'면접 D-DAY',sub:'아침 8시',sc:'#8a3a4a',p:['book','lamp','bowl','book'],n:{nm:'룸메이트',male:1,top:0x8ad0a8,jacket:null,bottom:0x4a5a7a},me:'취업 준비생',
 L:[[0,'야! 오늘 면접이잖아. 지금 8시야!'],[1,'으악, 늦잠 잤다!'],[0,'안내문 잘 보고 챙겨. 초코 조심하고!']]},
c1_proverb:{o:0,w:0xd8e8c8,f:0xc8a878,c:0x8a5a36,cb:0x6a4626,sh:[0xe8503a,0x5a9ad8,0xe8c050,0x6ab87a],sign:'3학년 2반',sub:'국어 · 속담',sc:'#8a4a14',p:['book','lamp','book','bowl'],n:{nm:'국어 선생님',male:1,top:0xf0e8d8,jacket:0x7a5a3a,bottom:0x2a2a34},me:'중학생',
 L:[[0,'오늘은 속담이야. 어이, 거기 조는 사람!'],[1,'으음… 호랑이도 제 말 하면… 쿨쿨…'],[0,'그럼 꿈속에서 직접 겪어 보렴!']]},
c1_museum:{o:0,w:0x7a3a44,f:0xb89a78,c:0xf0e4c8,cb:0x5a3a2a,sh:[0x7cbfa4,0xd8a830,0x9c9c96,0x8a3a2a],sign:'우리 역사관',sub:'한국사 현장학습',sc:'#8a4a14',p:['bowl','book','lamp','sample'],n:{nm:'학예사 선생님',male:1,top:0xf0e8d8,jacket:0x3a5a4a,bottom:0x2a2a34},me:'중학생',
 L:[[0,'큰일 났어! 유물들이 다리가 생겨서 달아났어!'],[1,'네?! 유물이요?'],[0,'붙잡아서 맞는 시대에 올려 줘. 해태도 조심하고!']]},
c1_library:{o:0,w:0x34406a,f:0x6a4a34,c:0x8a5a36,cb:0x5a3a26,sh:[0xd86a5a,0x5a9ad8,0xe8c050,0x6ab87a],sign:'도서관',sub:'밤 10시 · 문 닫음',sc:'#5a3a6a',p:['book','lamp','book','book'],n:{nm:'사서 선생님',male:1,top:0xe8e0d0,jacket:0x6a3a5a,bottom:0x2a2a34},me:'중학생',
 L:[[1,'(내일 영어 시험인데 단어장을 두고 왔어…)'],[0,'흠, 방금 문 소리가 났는데?'],[1,'(들키면 안 돼. 돌아보면 멈추자!)']]},
c1_lab:{o:0,w:0xdce8e4,f:0xb8c4c8,c:0x2e3a40,cb:0x8a98a0,sh:[0x8ae8c8,0xe8a0c8,0xf0d060,0x8ab8ff],sign:'과학실',sub:'수행평가 D-0',sc:'#1f7a6a',p:['sample','bowl','book','lamp'],n:{nm:'과학 선생님',male:1,top:0xffffff,jacket:0xf4f4f4,bottom:0x3a3a4a},me:'중학생',
 L:[[0,'오늘 수행평가는 실험 다섯 개야. 순서를 꼭 지켜!'],[1,'틀리면 어떻게 되나요?'],[0,'펑! 하지. 그리고 개구리가 탈출했으니 조심해.']]},
c1_paper:{o:0,w:0xd8e4c8,f:0xb08a5a,c:0xc89a62,cb:0x8a6a48,sh:[0x3a6ac8,0xc83a3a,0x3a8a4a,0xffd447],sign:'3학년 2반',sub:'중학교 마지막 시험',sc:'#2a6a4a',p:['book','paper','chalk','calc'],n:{nm:'담임 선생님',male:1,top:0xffffff,jacket:0x4a5a7a,bottom:0x3a3a4a},me:'중학생',
 L:[[0,'중학교 마지막 수학 시험이야. 고등학교가 걸렸어!'],[1,'어젯밤 새워서 너무 졸린데요…'],[0,'졸면 안 돼! 빈칸은 하나도 남기지 말고.']]},
t2_acrobat:{o:0,w:0x7a2a3a,f:0xc8a070,c:0xe8c050,cb:0xa02a3a,sh:[0xffd447,0xe84a4a,0x4a8ae8,0xffffff],sign:'별빛 서커스',sub:'오늘 밤 공중그네 피날레',sc:'#b0203a',p:['trophy','ball','flag'],n:{nm:'단장',male:1,top:0xffffff,jacket:0xb0203a,bottom:0x2a2a2a},me:'곡예사',
 L:[[0,'오늘 피날레야. 천막 꼭대기 왕관까지 그네만 갈아타며 올라가야 해.'],[1,'그네 타이밍만 잘 맞추면 돼요. 떨어져도 다시 올라갈게요!'],[0,'관객들이 숨 죽이고 보고 있어. 멋지게 날아 봐!']]},
t2_actor:{o:0,w:0x3a3048,f:0x5a4a3a,c:0xd8c8a8,cb:0x4a3a5a,sh:[0xe8d8a8,0xc84a6a,0x8a6ac8],sign:'촬영장 B동',sub:'거울 방 세트',sc:'#6a3a8a',p:['mirror','book','cup'],n:{nm:'감독',male:1,top:0x2a2a2a,bottom:0x3a3a4a,cap:0x2a2a2a},me:'배우',
 L:[[0,'이번 컷은 거울 방이야. 2.5초 전의 너랑 마주 서야 해.'],[1,'데칼코마니처럼 딱 맞게 서 볼게요.'],[0,'좋아, 카메라 돈다. 레디… 액션!']]},
t2_agent:{o:0,w:0xd8e4ec,f:0xb8c4cc,c:0xf4f4f4,cb:0x4a6a8a,sh:[0x4a8ae8,0x8ab4e8,0xffffff],sign:'고객 상담 센터',sub:'친절 · 신속 · 정확',sc:'#2a5a8a',p:['headset','screen','cup'],n:{nm:'팀장',male:0,top:0xffffff,jacket:0x2a4a7a,bottom:0x2a3a5a},me:'상담원',
 L:[[0,'3자 통화가 들어왔어. 양쪽 다 많이 화가 나 있어.'],[1,'거친 말은 쿠션어로 바꿔서 전해 드릴게요.'],[0,'좋아, 둘 다 진정시키고 통화를 마무리해 줘.']]},
t2_arch:{o:1,w:0xe8c890,f:0xd8b070,c:0xa08050,cb:0x7a5a3a,sh:null,sign:'피라미드 발굴 캠프',sub:'제7 탐사대',sc:'#7a4a1a',p:['map','lamp','shovel'],n:{nm:'탐사대장',male:1,top:0xd8c8a0,bottom:0x8a7a5a,cap:0xc8b080},me:'고고학자',
 L:[[0,'피라미드 가장 깊은 방에 전설의 보석이 있다더군.'],[1,'제가 들어가서 가져올게요. 입구까지 무사히요!'],[0,'조심해. 보석을 들면 미라들이 깨어난다는 기록이 있어.']]},
t2_barista:{o:0,w:0x6a4a34,f:0x8a6a4a,c:0xd8c0a0,cb:0x4a3020,sh:[0x8a5a3a,0xc8a070,0x5a3a20,0xe8d8b8],sign:'로스터리 카페',sub:'오늘의 원두 · 스페셜티',sc:'#5a3a20',p:['cup','bag','grinder'],n:{nm:'로스팅 실장',male:1,top:0xf0e8d8,jacket:0x5a3a20,bottom:0x3a3a3a},me:'바리스타',
 L:[[0,'오늘이 카페 오픈 첫날이야! 원두부터 손님 응대까지 부탁해.'],[1,'로스팅하고, 내리고, 라떼아트까지 해낼게요.'],[0,'좋아, 첫 손님이 반할 커피를 만들어 줘!']]},
t2_baseball:{o:1,w:0x2a6a3a,f:0x4a9a4a,c:0xd8c0a0,cb:0x2a4a8a,sh:null,sign:'인생 마을 야구장',sub:'홈 · 외야 수비 훈련',sc:'#1a3a7a',p:['ball','glove','bat'],n:{nm:'코치',male:1,top:0xffffff,jacket:0x1a3a7a,bottom:0xe8e8e8,cap:0x1a3a7a},me:'야구선수',
 L:[[0,'오늘은 외야 수비다. 높이 뜬 공을 끝까지 따라가!'],[1,'낙하지점 먼저 보고 달려갈게요.'],[0,'좋아, 5아웃 잡으면 오늘 훈련 끝이다!']]},
t2_basketball:{o:0,w:0x8a5a3a,f:0xd8a060,c:0xe87a2a,cb:0x2a2a4a,sh:[0xe87a2a,0xffffff,0x2a2a4a],sign:'실내 농구장',sub:'1:1 매치',sc:'#c85a1a',p:['ball','trophy','cup'],n:{nm:'감독',male:1,top:0xffffff,jacket:0x2a2a4a,bottom:0x2a2a4a},me:'농구선수',
 L:[[0,'상대 에이스가 1:1을 신청했다. 먼저 7점이야.'],[1,'공격은 돌파, 수비는 스틸이랑 블록으로 갈게요.'],[0,'좋아, 코트에 올라가서 실력을 보여 줘!']]},
t2_cabin:{o:0,w:0x1a2a4a,f:0x2a3a5a,c:0xc8d0e0,cb:0x3a4a6a,sh:[0x6a8ad8,0xe8e8f8,0x4a5a8a],sign:'야간 비행 KE-777',sub:'객실 조명 · 무드등',sc:'#3a5a9a',p:['cup','tray','lamp'],n:{nm:'사무장',male:0,top:0xffffff,jacket:0x2a3a6a,bottom:0x2a3a6a},me:'승무원',
 L:[[0,'승객분들이 다 주무시는 시간이에요. 조명도 낮췄어요.'],[1,'아무도 깨우지 않고 조용히 처리할게요.'],[0,'돌발 상황이 생기면 부탁해요. 발소리도 조심!']]},
t2_cook:{o:0,w:0xe8e4dc,f:0x8a8a8a,c:0xd8d8d8,cb:0x9a9aa0,sh:[0xc84a2a,0xe8c050,0x4a8a3a,0xe8e8e8],sign:'주방',sub:'저녁 러시 · 손님 세 팀',sc:'#a03a1a',p:['pot','pan','knife'],n:{nm:'총주방장',male:1,top:0xffffff,bottom:0x2a2a2a,cap:0xffffff},me:'요리사',
 L:[[0,'저녁 손님 몰려온다! 볶음밥, 스테이크, 팬케이크야.'],[1,'썰기부터 플레이팅까지 제가 다 할게요.'],[0,'태우지만 마. 불 앞에서 서두르지는 말고!']]},
t2_creator:{o:0,w:0x3a2a5a,f:0x4a3a6a,c:0x2a2a3a,cb:0x5a3a8a,sh:[0xe84a8a,0x4ae8e8,0xffd447],sign:'편집실',sub:'구독 · 좋아요 · 알림 설정',sc:'#e84a8a',p:['screen','mic','cup'],n:{nm:'PD',male:0,top:0x2a2a2a,bottom:0x4a4a5a},me:'크리에이터',
 L:[[0,'촬영본이 산더미야. 조회수 1,000만 찍어야 해.'],[1,'명장면은 살리고 지루한 부분은 싹둑 자를게요.'],[0,'좋아, 편집 시작! 썸네일감 놓치지 마.']]},
t2_cult:{o:0,w:0x2a1a2a,f:0x3a2a2a,c:0x5a2a3a,cb:0x2a1a20,sh:[0xffb050,0xc8a050,0x8a2a3a],sign:'지하 예배당',sub:'의식 직전',sc:'#c8a050',p:['candle','candle','book'],n:{nm:'측근',male:1,top:0x3a1a2a,bottom:0x2a1a20,cap:0x3a1a2a},me:'교주',
 L:[[0,'교주님, 신도들 사이에 잠입한 기자가 섞여 있다는 소문입니다.'],[1,'수상한 사람은 내가 직접 가려내겠어요.'],[0,'세 번 찾아내셔야 합니다. 의식이 곧 시작돼요.']]},
t2_daycare:{o:0,w:0xfff0d8,f:0xf8d8a8,c:0xffe8a0,cb:0x8ad0a0,sh:[0xff8a8a,0x8ad0ff,0xffd447,0xa8e88a],sign:'해님 어린이집',sub:'아기반 · 놀이 시간',sc:'#e0703a',p:['rattle','toy','ball'],n:{nm:'원장 선생님',male:0,top:0xffe0e8,bottom:0x6a8ac8},me:'어린이집 교사',
 L:[[0,'선생님, 아기들이 엉금엉금 사방으로 기어 다녀요!'],[1,'딸랑이로 하나씩 안전 매트까지 데려갈게요.'],[0,'부딪히지 않게 앞을 막아 주세요. 부탁해요!']]},
t2_designer:{o:0,w:0xf4f4f8,f:0xd8d8e0,c:0xffffff,cb:0x2a2a3a,sh:[0xe83aa8,0x3a8ae8,0xffd447,0x2a2a2a],sign:'디자인 스튜디오',sub:'픽셀 퍼펙트',sc:'#e03aa0',p:['screen','pen','plant'],n:{nm:'아트 디렉터',male:0,top:0x2a2a2a,bottom:0x2a2a2a},me:'디자이너',
 L:[[0,'런칭 전날인데 화면 블록들이 전부 비뚤어졌어.'],[1,'마젠타 가이드에 칼각으로 맞춰 둘게요.'],[0,'1픽셀도 어긋나면 안 돼. 믿을게!']]},
t2_dev:{o:0,w:0x1a2230,f:0x2a3240,c:0x3a4250,cb:0x1a2a3a,sh:[0x4ae87a,0x3a8ae8,0xe8e8e8],sign:'서버실',sub:'코어 4기 · 정전',sc:'#3ae07a',p:['screen','screen','cup'],n:{nm:'CTO',male:1,top:0x3a3a4a,bottom:0x2a2a3a},me:'개발자',
 L:[[0,'서버 코어 4개가 전부 꺼졌어. 서비스가 멈췄다고!'],[1,'논리 게이트로 신호를 흘려서 하나씩 부팅할게요.'],[0,'좋아, 빨리 살려 줘. 전국이 기다리고 있어.']]},
t2_diplomat:{o:0,w:0xe8dcc8,f:0x8a6a4a,c:0x6a4a3a,cb:0x4a2a20,sh:[0xc8302a,0x2a4a9a,0xffffff],sign:'대한민국 대사관',sub:'영사과 · 긴급',sc:'#2a4a9a',p:['flag','book','stamp'],n:{nm:'대사',male:1,top:0xffffff,jacket:0x2a2a3a,bottom:0x2a2a3a,tie:0xc8302a},me:'외교관',
 L:[[0,'현지 상황이 급해졌네. 교민 아홉 명이 네 구역에 흩어져 있어.'],[1,'시내와 운하를 건너 전세기까지 모시고 갈게요.'],[0,'한 명도 빠짐없이 부탁하네. 전세기는 곧 뜬다.']]},
t2_eng:{o:0,w:0x5a6070,f:0x4a4e58,c:0x8a8e98,cb:0xe8b030,sh:[0xe8b030,0x8a8e98,0x3a3e48],sign:'발전 설비동',sub:'진동 경보 단계 3',sc:'#e8a020',p:['wrench','screen','gauge'],n:{nm:'공장장',male:1,top:0x3a5a8a,bottom:0x2a3a5a,helmet:0xffd447},me:'엔지니어',
 L:[[0,'기계가 공진으로 폭주하고 있어! 이대로면 부서진다.'],[1,'역위상 펄스로 흔들림을 잠재워 볼게요.'],[0,'좋아, 타이밍이 생명이다. 맡길게!']]},
t2_farm:{o:1,w:0x8ab858,f:0x7aa848,c:0xa08050,cb:0x7a5a3a,sh:null,sign:'인생 마을 논',sub:'가뭄 · 장마 대비',sc:'#4a7a2a',p:['basket','shovel','plant'],n:{nm:'이장님',male:1,top:0xe8e0c8,bottom:0x5a5a4a,cap:0xd8c890},me:'농부',
 L:[[0,'윗논은 바짝 말랐는데 아랫논은 물이 넘치려고 하네.'],[1,'물꼬를 열고 닫아서 물을 골고루 나눌게요.'],[0,'홍수만 막아 주면 올해 농사는 풍년이야!']]},
t2_film:{o:0,w:0x2a2a30,f:0x3a3a40,c:0x4a4a50,cb:0x2a2a2a,sh:[0xffd447,0xe8e8e8,0xc83a3a],sign:'블록버스터 세트장',sub:'씬 42 · 원테이크',sc:'#ffd447',p:['clap','camera','cup'],n:{nm:'조감독',male:0,top:0x2a2a2a,bottom:0x3a3a4a,cap:0xc83a3a},me:'영화감독',
 L:[[0,'감독님, 원테이크 씬 준비 끝났습니다. 카메라 3대 대기 중!'],[1,'맞는 카메라가 잡는 순간 큐 사인을 줄게요.'],[0,'NG 없이 한 번에 가시죠. 슬레이트 칩니다!']]},
t2_fin:{o:0,w:0x1a2a3a,f:0x2a3440,c:0x3a4a5a,cb:0x1a2430,sh:[0x3ae87a,0xe83a4a,0xe8e8e8],sign:'트레이딩 룸',sub:'장 마감 1시간 전',sc:'#3ae07a',p:['screen','screen','cup'],n:{nm:'본부장',male:1,top:0xffffff,jacket:0x2a2a3a,bottom:0x2a2a3a,tie:0x2a4a9a},me:'금융인',
 L:[[0,'쌍둥이 자산 가격이 크게 벌어졌어. 기회야.'],[1,'괴리가 가장 클 때 엮어서 차익을 낚을게요.'],[0,'타이밍이 전부다. 황금 순간을 놓치지 마.']]},
t2_fire:{o:0,w:0xc8483a,f:0x6a6a6a,c:0xd8d8d8,cb:0xc8302a,sh:[0xffd447,0xc8302a,0xe8e8e8],sign:'인생 마을 소방서',sub:'119 출동 대기',sc:'#c8302a',p:['helmet','radio','axe'],n:{nm:'소방서장',male:1,top:0x2a2a3a,bottom:0x2a2a3a,cap:0xc8302a},me:'소방관',
 L:[[0,'아파트 화재 신고! 위층에 불길이 번지고 있다.'],[1,'바로 진입해서 화점 뿌리까지 꺼 버릴게요.'],[0,'고압 방수 준비 끝. 무조건 무사히 돌아와라!']]},
t2_guide:{o:1,w:0x8ac8e8,f:0xd8c8a8,c:0xe8d8b8,cb:0x3a8a6a,sh:null,sign:'시티 투어',sub:'랜드마크 4곳 · 단체',sc:'#2a7a5a',p:['flag','map','camera'],n:{nm:'여행사 실장',male:0,top:0xfff0d0,jacket:0x3a8a6a,bottom:0x3a3a4a},me:'여행 가이드',
 L:[[0,'오늘 단체 손님은 8분이에요. 다들 구경하다 잘 흩어지세요.'],[1,'깃발 들고 한 분도 안 잃어버리고 모실게요.'],[0,'랜드마크 4곳 돌고 투어 버스까지! 잘 부탁해요.']]},
t2_hair:{o:0,w:0xf8e8ec,f:0xe8d8dc,c:0xffffff,cb:0xd8a8b8,sh:[0xe88aa8,0xffffff,0xc8a8e8,0x8ad0e8],sign:'헤어 살롱',sub:'커트 · 펌 · 염색',sc:'#c85a8a',p:['scissors','mirror','bottle'],n:{nm:'원장님',male:0,top:0x2a2a2a,bottom:0x2a2a2a},me:'미용사',
 L:[[0,'오늘 예약 손님 4분이에요. 원하는 길이가 다 달라요.'],[1,'커트에 염색에 웨이브까지, 마음에 쏙 들게 해 드릴게요.'],[0,'너무 짧게 자르면 되돌릴 수 없어. 조심!']]},
t2_heavy:{o:1,w:0xc8b090,f:0xa89070,c:0xe8b030,cb:0x5a5a5a,sh:null,sign:'도로 공사 현장',sub:'안전 제일',sc:'#c88a10',p:['cone','helmet','wrench'],n:{nm:'현장 소장',male:1,top:0xe87a2a,bottom:0x3a4a5a,helmet:0xffffff},me:'건축·정비 기사',
 L:[[0,'비 때문에 도로에 웅덩이가 잔뜩 패였어.'],[1,'굴삭기로 메우고, 크레인에 타설에 롤러까지 제가 다 할게요.'],[0,'차가 다녀도 꺼지지 않게 확실히 부탁해!']]},
t2_idol:{o:0,w:0x2a1a3a,f:0x3a2a4a,c:0xe84aa8,cb:0x2a1a3a,sh:[0xe84aa8,0x4ae8e8,0xffd447,0xffffff],sign:'가요대전 대기실',sub:'생방송 D-0',sc:'#e84aa8',p:['mic','mirror','cup'],n:{nm:'매니저',male:1,top:0x2a2a2a,bottom:0x2a2a2a,cap:0x2a2a2a},me:'아이돌',
 L:[[0,'생방송 들어간다! 그런데 무대 장비가 여기저기 흩어졌어.'],[1,'카메라 밖에선 장비를 줍고, 카메라 안에선 완벽하게 할게요.'],[0,'그래, 실수하면 전국에 다 나가. 파이팅!']]},
t2_organ:{o:0,w:0x2a2e3a,f:0x34343c,c:0x5a5a66,cb:0x23262f,sh:[0x8a8a96,0x3a6ac8,0xc8ccd8],sign:'뒷골목 사무실',sub:'불 꺼진 3층',sc:'#3a7ac8',p:['lamp','box','map'],n:{nm:'모집책',male:1,top:0x1a1a20,jacket:0x3a3a44,bottom:0x1a1a20,cap:0x14141a},me:'브로커',
 L:[[0,'이 박스, 해 뜨기 전에 은신처까지야. 안은 열어 보지 마.'],[1,'…냉각기 소리가 꽤 크네요.'],[0,'끄면 조용하지. 대신 식은 물건은 값이 없어. 알아서 해.']]},
t2_scam:{o:0,w:0x2c2846,f:0x3a2e3e,c:0x6a4a34,cb:0x2a2238,sh:[0xe05aa0,0x5ac8e0,0xc8c0ea],sign:'원룸 모니터방',sub:'커튼 친 4층',sc:'#c84a98',p:['screen','screen','cup'],n:{nm:'윗선',male:1,top:0x1a1a20,jacket:0x2a2a34,bottom:0x1a1a20},me:'사기꾼',
 L:[[0,'이번 대상은 가수야. 열하루 안에 이천오백만 원.'],[1,'…어떤 사람인 척하면 됩니까?'],[0,'그건 네가 정해. 대신 한 번 한 말은 바꾸지 마. 걸리면 너 혼자야.']]},
t2_odds:{o:1,w:0x2a3a4a,f:0x4a4a52,c:0x5a5a66,cb:0x1a2a22,sh:null,sign:'경기장 지하 주차장',sub:'킥오프 2시간 전',sc:'#2a8a5a',p:['ball','box','screen'],n:{nm:'전주',male:1,top:0xffffff,jacket:0x1a2a22,bottom:0x1a1a20,cap:0x14141a},me:'브로커',
 L:[[0,'오늘 각본은 셋이야. 둘만 맞으면 돼.'],[1,'선수가 흔들리면요?'],[0,'붙들어. 다만 너무 티 나면 배당판이 먼저 알아채지.']]},
t2_merc:{o:0,w:0x1e2a24,f:0x2e3430,c:0x4a5a50,cb:0x1a241e,sh:[0x8a3a2a,0x2a5a7a,0x8a6a2a],sign:'암시장 연락소',sub:'항구 뒤 창고',sc:'#3a9a6a',p:['box','map','radio'],n:{nm:'중개인',male:1,top:0x2a2a2a,jacket:0x4a3a2a,bottom:0x222228,cap:0x2a2a2a},me:'해결사',
 L:[[0,'밀수꾼 놈들 야적장에 장부가 하나 있어. 그걸 가져와.'],[1,'총소리가 나도 됩니까?'],[0,'시끄러울수록 네 몫이 줄어. 흔적을 남기면 네가 지워지고.']]},
t2_voice:{o:0,w:0x12201e,f:0x1c2826,c:0x3a2e26,cb:0x14201e,sh:[0x3affc0,0x1a5a48,0x2a3634],sign:'070 콜 룸',sub:'창문 없는 지하',sc:'#1a9a78',p:['screen','radio','cup'],n:{nm:'본부장',male:1,top:0x1a1a20,jacket:0x22302e,bottom:0x1a1a20},me:'총책',
 L:[[0,'오늘은 세 통이야. 두 통만 건져도 돼.'],[1,'…상대가 눈치채면요?'],[0,'그러면 네가 제일 먼저 잡히지. 말보다 숨소리를 들어.']]},
t2_tomb:{o:1,w:0x0e1428,f:0x2a2418,c:0x5a4a30,cb:0x241c10,sh:null,sign:'야산 중턱 가마터',sub:'새벽 1시',sc:'#c8a050',p:['box','map','lamp'],n:{nm:'감정꾼',male:1,top:0x2a2a22,jacket:0x4a4434,bottom:0x22201a,cap:0x2a2618},me:'도굴꾼',
 L:[[0,'여섯 점 나왔어. 해 뜨기 전에 트럭까지 못 옮기면 전부 꽝이야.'],[1,'다 지고 가면 무거워서 소리가 납니다.'],[0,'그러니까 머리를 써. 나눠 나르든, 버리고 튀든.']]},
t2_blend:{o:0,w:0x14221a,f:0x222c26,c:0x3a4a3a,cb:0x14201a,sh:[0x3a6ac8,0xc83a3a,0xd8b030],sign:'지하 배합실',sub:'간판 없는 공장',sc:'#3a9a5a',p:['box','cup','note'],n:{nm:'공장장',male:1,top:0xe8eee8,jacket:0x2a3a30,bottom:0x222228},me:'배합사',
 L:[[0,'이번 주 납품 세 건이야. 진짜처럼만 보이면 돼.'],[1,'원가는 어디까지 깎습니까?'],[0,'깎을 수 있는 데까지. 단, 사람이 쓰러지면 우리 다 끝이야.']]},
t2_wreck:{o:0,w:0x1a1228,f:0x1c1426,c:0x2a1e38,cb:0x14101c,sh:[0xc04aff,0x4a2a7a,0xffd447],sign:'원룸 방송실',sub:'새벽 3시',sc:'#c87aff',p:['screen','note','cup'],n:{nm:'편집자',male:0,top:0x3a3a48,bottom:0x22222c},me:'렉카',
 L:[[0,'큰일 났어요. 우리 얘기가 실시간 1위예요.'],[1,'…해명 방송 켤 거야. 내가 피해자인 걸로 간다.'],[0,'증거랑 말이 어긋나면 그대로 끝이에요.']]},
t2_king:{o:1,w:0x5a5a6a,f:0x6a6a70,c:0x8a7a6a,cb:0x4a3a3a,sh:null,sign:'우리 구역 입구',sub:'황소파 구역 → 이쪽',sc:'#c83a2a',p:['crown','bat','box'],n:{nm:'오른팔',male:1,top:0x2a2a2a,jacket:0x4a4a4a,bottom:0x2a2a2a},me:'지역의 왕',
 L:[[0,'형님, 황소파 놈들이 우리 구역을 넘보고 있습니다.'],[1,'그럼 이번엔 우리가 쳐들어가지.'],[0,'골목 끝에 구역 짱이 있습니다. 조심하십쇼!']]},
t2_lawyer:{o:0,w:0x6a4a34,f:0x5a3a2a,c:0x8a6a4a,cb:0x4a2a1a,sh:[0x8a2a2a,0x2a4a2a,0x2a2a5a,0xc8a050],sign:'법무법인 정의',sub:'형사 · 민사 · 증거 분석',sc:'#c8a050',p:['book','scale','paper'],n:{nm:'의뢰인',male:1,top:0xe8e8e8,jacket:0x5a5a6a,bottom:0x3a3a4a},me:'변호사',
 L:[[0,'변호사님, 저는 정말 억울합니다. 증언들이 다 엉터리예요.'],[1,'같은 장소, 같은 시각인데 말이 다른 증언을 찾아볼게요.'],[0,'모순만 찾으면 이길 수 있겠죠? 부탁드립니다.']]},
t2_magic:{o:0,w:0x2a1a4a,f:0x3a2a5a,c:0x6a3a8a,cb:0x2a1a3a,sh:[0xc8a0ff,0xffd447,0xe84a8a],sign:'마법 극장',sub:'오늘의 공연 · 거울 마술',sc:'#c8a0ff',p:['hat','card','candle'],n:{nm:'조수',male:0,top:0xc83a5a,bottom:0x2a2a2a},me:'마술사',
 L:[[0,'선생님, 거울 속 분신이 반대로 움직여요!'],[1,'반전된 동선을 읽어서 둘 다 마법진에 올릴게요.'],[0,'동시에 올라서야 마술이 완성돼요. 관객들이 기다려요!']]},
t2_missk:{o:0,w:0x3a1a3a,f:0x4a2a4a,c:0xf0d8e8,cb:0xc8a050,sh:[0xffd447,0xffffff,0xe88ab8],sign:'미스코리아 파이널',sub:'본선 무대 · 생중계',sc:'#ffd447',p:['crown','mirror','flower'],n:{nm:'코디',male:0,top:0x2a2a2a,bottom:0x2a2a2a},me:'참가자',
 L:[[0,'생중계 파이널이에요. 런웨이, 인터뷰, 플래시 순서예요.'],[1,'모든 시선이 저한테 오게 해 볼게요.'],[0,'좋아요. 넘어지지 말고, 웃음 잃지 말고!']]},
t2_monk:{o:1,w:0x6a8a5a,f:0x5a7a4a,c:0x8a6a4a,cb:0x5a3a2a,sh:null,sign:'산중 암자',sub:'감로수 공양',sc:'#7a4a1a',p:['bowl','candle','flower'],n:{nm:'큰스님',male:1,top:0x8a8070,bottom:0x8a8070,bald:true},me:'스님',
 L:[[0,'계곡 물이 불었구나. 감로수를 들고 절까지 가야 한다.'],[1,'한 방울도 쏟지 않고 징검다리를 건너겠습니다.'],[0,'마음을 고요히 하거라. 서두르면 쏟는 법이니.']]},
t2_nasa:{o:0,w:0x1a1a30,f:0x2a2a40,c:0xe8e8f0,cb:0x3a3a5a,sh:[0x8ab4ff,0xe8e8f0,0xffd447],sign:'NASA 관측 통제실',sub:'중력 렌즈 관측',sc:'#8ab4ff',p:['screen','telescope','cup'],n:{nm:'수석 연구원',male:0,top:0xffffff,bottom:0x3a3a5a},me:'연구원',
 L:[[0,'130억 광년 떨어진 은하의 빛이 들어오고 있어요.'],[1,'중력 렌즈로 빛을 굽혀서 센서에 모아 볼게요.'],[0,'성공하면 인류가 본 가장 오래된 빛이에요!']]},
t2_nco:{o:1,w:0x6a6a4a,f:0x6a5a3a,c:0x6a6a4a,cb:0x4a4a2a,sh:null,sign:'제1 보급소',sub:'최전선 → 참호',sc:'#3a4a1a',p:['ammo','medkit','radio'],n:{nm:'중대장',male:1,top:0x4a5a3a,bottom:0x4a5a3a,cap:0x4a5a3a},me:'부사관',
 L:[[0,'최전선 참호에 탄약이랑 구급함이 바닥났다.'],[1,'제가 직접 탄약과 포탄, 구급함을 나르겠습니다.'],[0,'진지가 무너지면 끝이다. 서둘러!']]},
t2_ocean:{o:0,w:0x1a3a5a,f:0x2a4a6a,c:0xc8d8e0,cb:0xe8b030,sh:[0xe8b030,0x4ae8e8,0xffffff],sign:'심해 탐사선',sub:'잠수정 격납고',sc:'#4ad8e8',p:['lamp','sample','screen'],n:{nm:'선장',male:1,top:0xffffff,bottom:0x2a3a5a,cap:0x2a3a5a},me:'해양 탐사원',
 L:[[0,'열수 분출공 근처는 칠흑같이 어둡다. 샘플 4개가 필요해.'],[1,'조명을 켜고 내려가서 다 채취해 올게요.'],[0,'산소 잘 보고 모선으로 꼭 돌아와라.']]},
t2_painter:{o:0,w:0xd8d4cc,f:0xa8a098,c:0xe8e0d0,cb:0x6a5a4a,sh:[0xe84a4a,0x4a8ae8,0xffd447,0x4ac87a],sign:'아틀리에',sub:'개인전 준비 중',sc:'#8a4a2a',p:['palette','brush','easel'],n:{nm:'갤러리 관장',male:0,top:0x2a2a2a,bottom:0x8a2a3a},me:'화가',
 L:[[0,'아틀리에 그림 속 색이 다 사라지고 흑백이 됐어요!'],[1,'붓길로 괴물을 가둬서 색을 되찾아 올게요.'],[0,'명화가 돌아와야 전시를 열 수 있어요. 부탁해요.']]},
t2_pastor:{o:0,w:0x3a3040,f:0x4a3a30,c:0x8a6a4a,cb:0x4a3020,sh:[0xffd447,0xffb050,0xe8e8e8],sign:'작은 교회',sub:'저녁 예배',sc:'#ffd447',p:['candle','book','candle'],n:{nm:'장로님',male:1,top:0xe8e8e8,jacket:0x3a3a4a,bottom:0x3a3a4a},me:'목사',
 L:[[0,'목사님, 아이가 이상해요. 다락방에서 혼자 중얼거려요.'],[1,'겁내지 마세요. 제가 올라가 볼게요.'],[0,'침대가 들썩거려요. 십자가를 꼭 쥐세요!']]},
t2_piano:{o:0,w:0x2a2430,f:0x5a3a2a,c:0x1a1a1a,cb:0x1a1a1a,sh:[0xe8e8e8,0x1a1a1a,0xc8a050],sign:'콘서트홀 무대 뒤',sub:'리사이틀 · 앙코르',sc:'#c8a050',p:['note','flower','cup'],n:{nm:'지휘자',male:1,top:0xffffff,jacket:0x1a1a1a,bottom:0x1a1a1a,tie:0x1a1a1a},me:'피아니스트',
 L:[[0,'오늘 악보가 살아 움직인다는 소문이 있어요.'],[1,'오선지 위를 달려서 마지막 마디까지 갈게요.'],[0,'멈추지 말고 끝까지 연주해 주세요!']]},
t2_pilot:{o:0,w:0x4a5a6a,f:0x5a6470,c:0x8a949e,cb:0x3a4a5a,sh:[0xe8e8e8,0x4a8ae8,0xffd447],sign:'작전 브리핑실',sub:'편대 요격 임무',sc:'#ffd447',p:['helmet','map','radio'],n:{nm:'편대장',male:1,top:0x5a6a4a,bottom:0x5a6a4a},me:'조종사',
 L:[[0,'적 편대가 구름 바다 위로 도망치고 있다.'],[1,'바로 이륙해서 락온 후 격추하겠습니다.'],[0,'좋아, 콜사인 확인. 출격하라!']]},
t2_polar:{o:1,w:0xd8e8f4,f:0xe8f0f8,c:0xc8d8e8,cb:0xe84a2a,sh:null,sign:'남극 기지',sub:'빙붕 시추 구역',sc:'#c8302a',p:['drill','sample','radio'],n:{nm:'기지 대장',male:1,top:0xe84a2a,bottom:0x3a3a4a,cap:0x3a3a4a},me:'극지 연구원',
 L:[[0,'블리자드가 오기 전에 빙붕 코어 샘플 5개를 확보해야 해.'],[1,'시추해서 드론으로 바로바로 보낼게요.'],[0,'얼음이 갈라진 곳은 조심해라!']]},
t2_police:{o:0,w:0x3a4a6a,f:0x4a4e58,c:0xd8d8e0,cb:0x2a3a6a,sh:[0x2a3a6a,0xe8e8e8,0xffd447],sign:'인생 마을 경찰서',sub:'강력계',sc:'#2a3a8a',p:['radio','paper','cup'],n:{nm:'반장님',male:1,top:0xe8e8f0,jacket:0x2a3a6a,bottom:0x2a3a5a,cap:0x2a3a6a},me:'경찰관',
 L:[[0,'수배범이 골목으로 달아났다. 비까지 오는군.'],[1,'끝까지 쫓아가서 호송차에 태우겠습니다.'],[0,'놓치면 안 된다. 출동!']]},
t2_politician:{o:0,w:0xe8e4dc,f:0x8a2a2a,c:0x6a4a3a,cb:0x3a2a20,sh:[0x2a4a9a,0xc8302a,0xffffff],sign:'선거 캠프',sub:'D-1 · 마지막 유세',sc:'#2a4a9a',p:['mic','flag','paper'],n:{nm:'선거 참모',male:0,top:0xffffff,jacket:0x2a4a9a,bottom:0x2a2a3a},me:'후보',
 L:[[0,'내일이 투표일이에요. 아직 마음 못 정한 유권자가 많아요.'],[1,'한 명이라도 더 만나서 마음을 얻을게요.'],[0,'과반만 넘기면 당선이에요. 힘내세요!']]},
t2_progamer:{o:0,w:0x1a1a2a,f:0x2a2a3a,c:0x2a2a3a,cb:0x4a2a8a,sh:[0x8a4ae8,0x4ae8e8,0xe84a8a],sign:'결승 무대 부스',sub:'최종 세트',sc:'#8a4ae8',p:['screen','headset','cup'],n:{nm:'코치',male:1,top:0x4a2a8a,bottom:0x2a2a2a},me:'프로게이머',
 L:[[0,'최종 세트다. 라이벌 3명이 전부 너만 노릴 거야.'],[1,'룬 콤보로 하나씩 잡고 넥서스까지 밀게요.'],[0,'우승컵이 바로 눈앞이다. 가자!']]},
t2_rapper:{o:0,w:0x3a3a40,f:0x4a4a50,c:0x8a8a90,cb:0x2a2a30,sh:[0xffd447,0xe84a4a,0x4ae8a8],sign:'막차 · 2호선',sub:'언더그라운드 사이퍼',sc:'#ffd447',p:['mic','speaker','cup'],n:{nm:'크루 형',male:1,top:0x2a2a2a,bottom:0x3a4a6a,cap:0xc83a3a},me:'래퍼',
 L:[[0,'막차 안에서 사이퍼가 열렸다. 마이크 잡는 놈이 주인공이야.'],[1,'마이크 낚아채서 칸 전체를 내 팬으로 만들게요.'],[0,'좋아, 비트 들어간다. 보여 줘!']]},
t2_reporter:{o:0,w:0xe0dcd4,f:0x8a8a8a,c:0xe8e4dc,cb:0x3a3a4a,sh:[0xe8e8e8,0xc8302a,0x2a2a2a],sign:'인생일보 편집국',sub:'단독 · 특종',sc:'#c8302a',p:['camera','paper','cup'],n:{nm:'편집장',male:1,top:0xffffff,bottom:0x3a3a4a,tie:0xc8302a},me:'기자',
 L:[[0,'제보가 들어왔어. 그런데 누군가 계속 방해하고 있어.'],[1,'방해를 뚫고 진실을 사진으로 남길게요.'],[0,'내일 1면이다. 셔터 타이밍 놓치지 마!']]},
t2_sf:{o:0,w:0x3a3e34,f:0x4a4a40,c:0x5a5a4a,cb:0x2a2e24,sh:[0x4a5a3a,0x2a2a2a,0x8a8a6a],sign:'작전 대기실',sub:'건물 진입 작전',sc:'#8a9a5a',p:['map','radio','ammo'],n:{nm:'팀장',male:1,top:0x3a3e34,bottom:0x3a3e34,cap:0x2a2a2a},me:'특수부대원',
 L:[[0,'낡은 아파트에 무장 세력이 숨어 있다.'],[1,'방마다 진입해서 깔끔하게 소탕하겠습니다.'],[0,'레이저 한 줄로 정확하게. 진입 준비!']]},
t2_singer:{o:0,w:0x3a2030,f:0x5a3a2a,c:0x8a2a3a,cb:0x3a1a20,sh:[0xffd447,0xe8e8e8,0x8a2a3a],sign:'오래된 극장',sub:'오늘 밤 단 하루 공연',sc:'#ffd447',p:['mic','note','flower'],n:{nm:'극장 관리인',male:1,top:0x5a4a3a,bottom:0x3a3a3a},me:'가수',
 L:[[0,'이 극장엔 유령 오케스트라가 산다오. 악보도 다 흩어졌지.'],[1,'악보 10장을 다 모아서 마이크 앞에서 노래할게요.'],[0,'유령들한테 잡히지 않게 조심하시오.']]},
t2_soccer:{o:1,w:0x2a7a3a,f:0x3a9a4a,c:0xe8e8e8,cb:0x2a4a8a,sh:null,sign:'인생 마을 스타디움',sub:'후반 추가 시간',sc:'#1a3a8a',p:['ball','cone','trophy'],n:{nm:'감독',male:1,top:0x2a2a3a,bottom:0x2a2a3a},me:'축구선수',
 L:[[0,'하프라인부터 혼자 뚫어야 한다. 수비가 두꺼워.'],[1,'돌파해서 골키퍼랑 1:1로 3골 넣을게요.'],[0,'좋아, 관중들이 네 이름을 부르고 있다!']]},
t2_spy:{o:0,w:0x1a1e24,f:0x2a2e34,c:0x3a3e44,cb:0x1a1e24,sh:[0x4ae87a,0x2a2a2a,0x8a8a8a],sign:'안전 가옥',sub:'작전명: 그림자',sc:'#4ae87a',p:['screen','paper','radio'],n:{nm:'요원 K',male:0,top:0x2a2a2a,jacket:0x1a1a1a,bottom:0x1a1a1a},me:'정보요원',
 L:[[0,'적 시설 안에 도청 단말기 4대가 숨겨져 있어.'],[1,'그림자를 타고 들어가서 전부 털고 빠져나올게요.'],[0,'경비 시야에 들어가면 끝이야. 조용히.']]},
t2_swim:{o:1,w:0x4a9ad8,f:0xd8c8a0,c:0xe8e8e8,cb:0x2a6aa8,sh:null,sign:'오픈워터 마라톤',sub:'출발선',sc:'#1a5aa0',p:['cup','trophy','flag'],n:{nm:'코치',male:0,top:0x2a6aa8,bottom:0x2a2a3a,cap:0xffffff},me:'수영선수',
 L:[[0,'오늘 바다는 역조가 세다. 장애물도 떠다니고.'],[1,'역조는 뚫고, 장애물은 잠영으로 피할게요.'],[0,'1위로 골인하면 국가대표다. 출발 준비!']]},
t2_tax:{o:0,w:0xe8e4d8,f:0x9a8a7a,c:0xf4f0e8,cb:0x5a6a7a,sh:[0xe8e0c8,0x2a4a7a,0xc8a050],sign:'세무 회계 사무소',sub:'종합소득세 신고',sc:'#2a4a7a',p:['paper','calc','cup'],n:{nm:'사장님 고객',male:1,top:0xe8e8e8,jacket:0x6a5a4a,bottom:0x3a3a3a},me:'세무사',
 L:[[0,'세금이 너무 많이 나왔어요. 방법이 없을까요?'],[1,'공제 항목을 다 찾아서 환급으로 바꿔 드릴게요.'],[0,'정말요? 잘 부탁드립니다, 세무사님!']]},
t2_teacher:{o:0,w:0xf0e8d8,f:0xc8a070,c:0xc89a60,cb:0x8a6a4a,sh:[0xe84a4a,0xffd447,0x4a8ae8,0x4ac87a],sign:'3학년 2반',sub:'4교시 · 수업 중',sc:'#2a6a3a',p:['book','apple','chalk'],n:{nm:'교감 선생님',male:1,top:0xffffff,jacket:0x5a5a6a,bottom:0x3a3a4a},me:'교사',
 L:[[0,'선생님, 2반 교실이 또 난리입니다.'],[1,'떠드는 아이들을 정리하고 판서를 끝내 볼게요.'],[0,'4교시 안에 수업을 마쳐 주세요. 부탁합니다.']]},
t2_wine:{o:0,w:0x4a2028,f:0x5a3a2a,c:0x6a3a2a,cb:0x3a1a1a,sh:[0x6a1a2a,0x8a2a3a,0xc8a050,0x3a5a2a],sign:'와인 셀러',sub:'블라인드 테이스팅',sc:'#c8a050',p:['bottle','glass','glass'],n:{nm:'셀러 마스터',male:1,top:0xffffff,jacket:0x3a1a1a,bottom:0x2a2a2a},me:'소믈리에',
 L:[[0,'라벨을 가린 와인이야. 향 다섯 가지를 찾아내 봐.'],[1,'눈을 감고 향기의 흐름을 따라가 볼게요.'],[0,'정답이면 오늘의 수석 소믈리에는 자네야.']]}
};

const CSS=`#mgTalk{position:fixed;inset:0;z-index:9;background:#000;font-family:'Noto Sans KR','Malgun Gothic',sans-serif}
#mgTalk canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#mgTalk .bub{position:absolute;left:50%;top:24%;transform:translateX(-50%);width:max-content;max-width:min(560px,86vw);background:#fffaf2;color:#2a2a2a;border-radius:18px;padding:12px 24px 14px;font:800 clamp(16px,2.6vw,21px)/1.45 'Noto Sans KR',sans-serif;box-shadow:0 8px 30px #0006;opacity:0;transition:opacity .35s;text-align:center;word-break:keep-all;pointer-events:none}
#mgTalk .bub.on{opacity:1}#mgTalk .bub small{display:block;font:700 13px 'Noto Sans KR',sans-serif;color:var(--tc,#2a8a5a);margin-bottom:4px}
#mgTalk .nx{position:absolute;left:50%;bottom:max(22px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:10px;align-items:center}
#mgTalk .nx span{font:700 13px 'Noto Sans KR',sans-serif;color:#fff;background:#0008;border-radius:999px;padding:7px 14px}
#mgTalk .nx button{font:800 18px 'Noto Sans KR',sans-serif;padding:12px 26px;border-radius:14px;border:0;background:#ffd447;color:#2a1a08;cursor:pointer;box-shadow:0 6px 20px #0006;display:none}
#mgTalk .skip{position:absolute;right:max(14px,env(safe-area-inset-right));top:max(14px,env(safe-area-inset-top));font:700 13px 'Noto Sans KR',sans-serif;color:#fff;background:#0007;border:1px solid #fff4;border-radius:999px;padding:7px 14px;cursor:pointer}`;

function play(root,id,ctx){
  const D=T[id];if(!D||OWN[id]||!window.THREE)return Promise.resolve();
  return new Promise(resolve=>{
  ctx=ctx||{};
  if(!document.getElementById('mgTalkCss')){const s=document.createElement('style');s.id='mgTalkCss';s.textContent=CSS;document.head.appendChild(s)}
  const W3=window.W3D||{};const SS=(typeof S!=='undefined'&&S)||{};
  const male=ctx.male!==false,look=ctx.look;
  const wrap=document.createElement('div');wrap.id='mgTalk';wrap.style.setProperty('--tc',D.sc||'#2a8a5a');root.appendChild(wrap);
  let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true})}catch(e){wrap.remove();resolve();return}
  renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));wrap.appendChild(renderer.domElement);
  const scene=new THREE.Scene();const cam=new THREE.PerspectiveCamera(52,1,.1,120);
  const M=c=>new THREE.MeshLambertMaterial({color:c}),MB=c=>new THREE.MeshBasicMaterial({color:c});
  const UB=new THREE.BoxGeometry(1,1,1);
  const BX=(w,h,d,mt,x,y,z,par)=>{const m=new THREE.Mesh(UB,typeof mt==='number'?M(mt):mt);m.scale.set(w,h,d);m.position.set(x,y,z);(par||scene).add(m);return m};
  const CY=(rt,rb,h,mt,x,y,z,par,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||16),typeof mt==='number'?M(mt):mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const SP=(r,mt,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),typeof mt==='number'?M(mt):mt);m.position.set(x,y,z);(par||scene).add(m);return m};
  const shade=(c,k)=>{const o=new THREE.Color(c);o.multiplyScalar(k);return o.getHex()};
  const out=!!D.o;
  scene.background=new THREE.Color(out?shade(D.w,1.15):shade(D.w,.6));
  scene.fog=new THREE.Fog(scene.background.getHex(),14,out?40:28);
  scene.add(new THREE.HemisphereLight(0xfff8f0,out?0x6a7a5a:0x5a5060,.85));
  const sun=new THREE.DirectionalLight(0xfff2dc,.55);sun.position.set(-4,9,6);scene.add(sun);
  const key=new THREE.PointLight(0xfff0d8,.5,14);key.position.set(0,3.6,1.5);scene.add(key);

  /* ---- 취업 4종 전용 무대: 상대는 책상(식탁)에 앉고, 나는 그 옆에 선다 ---- */
  const C2=/^c[23]_/.test(id),HOME=id==='c2_dress'||id==='c2_late',DIN=id==='c2_dinner',smokes=[];
  function board(w,h,px,x,y,z,draw){const cv=document.createElement('canvas');cv.width=px;cv.height=Math.round(px*h/w);draw(cv.getContext('2d'),cv.width,cv.height);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true}));m.position.set(x,y,z);scene.add(m);return m}
  const sign=(title,sub,col,x,y,z)=>{BX(2.08,1.0,.06,0x8a6a48,x,y,z-.04);board(2,.92,400,x,y,z,(g,w,h)=>{g.fillStyle='#fbf8f2';g.fillRect(0,0,w,h);g.fillStyle=col;g.fillRect(0,0,w,16);g.textAlign='center';
    g.font="900 58px 'Noto Sans KR','Malgun Gothic',sans-serif";g.fillText(title,w/2,100,w-30);g.fillStyle='#5a5a5a';g.font="700 32px 'Noto Sans KR','Malgun Gothic',sans-serif";g.fillText(sub,w/2,154,w-30)})};
  const clock=(h,m,x,y,z)=>{const c=CY(.34,.34,.08,0x3a3a44,x,y,z,null,28);c.rotation.x=Math.PI/2;const f=CY(.29,.29,.02,0xfdfcf6,x,y,z+.05,null,28);f.rotation.x=Math.PI/2;
    const hand=(a,len,w)=>{const g=new THREE.Group();g.position.set(x,y,z+.07);g.rotation.z=-a;scene.add(g);BX(w,len,.015,0x1a1a22,0,len/2,0,g)};hand((h%12+m/60)/12*Math.PI*2,.15,.035);hand(m/60*Math.PI*2,.23,.022)};
  const win=(x,y,z,city)=>{BX(2.2,1.5,.08,0xf8f6f0,x,y,z);BX(2.0,1.3,.04,MB(0xa8dcf8),x,y,z+.04);if(city)[[-.75,.5],[-.35,.85],[.1,.6],[.5,.95],[.82,.45]].forEach(([dx,h])=>{BX(.3,h,.02,MB(0x7a94b8),x+dx,y-.65+h/2,z+.07);for(let j=.15;j<h-.1;j+=.2)BX(.18,.07,.01,MB(0xfff2b0),x+dx,y-.65+j,z+.085)});else{SP(.2,MB(0xfff0a0),x+.5,y+.25,z+.02);for(const sx of[-1,1])BX(.34,1.55,.1,0xe8a0a8,x+sx*1.02,y,z+.1)}
    BX(.05,1.3,.02,0xf8f6f0,x,y,z+.1);BX(2.34,.09,.2,0xf8f6f0,x,y-.76,z+.08)};
  const mug=(c,x,y,z)=>{CY(.085,.075,.19,c,x,y+.095,z);CY(.07,.07,.01,0x5a3418,x,y+.19,z);const h=new THREE.Mesh(new THREE.TorusGeometry(.05,.016,6,12),M(c));h.position.set(x+.1,y+.1,z);scene.add(h)};
  const sheets=(x,y,z,n)=>{for(let i=0;i<n;i++)BX(.4,.014,.52,i%2?0xfdfcf6:0xf0eee6,x+(i%3-1)*.012,y+.008+i*.015,z).rotation.y=(i%4-1.5)*.05};
  const plant=(x,z,s)=>{CY(.22*s,.17*s,.4*s,0xc8784a,x,.2*s,z);[[0,.72,0,.3],[.18,.95,.05,.2],[-.16,.9,-.03,.22],[0,1.15,0,.16]].forEach(([a,b,c,r])=>SP(r*s,0x4a8a48,x+a*s,b*s,z+c*s))};
  const DX=-.55,DZ=-.15;   // 책상(식탁) 가운데
  function c2Set(){
    BX(16,.1,16,HOME||DIN?0xc89a6a:0x9aa4b4,0,-.05,0);for(let x=-7;x<7.5;x+=HOME?.62:1.3)BX(.018,.006,12,HOME||DIN?0xa87e52:0x8a94a4,x,.004,0);
    const wall=DIN?0xf0d8b0:HOME?0xf2e0cc:(id==='c2_coffee'?0xe4e8ee:0xe6e0d2);
    BX(14,6,.2,wall,0,3,-3.3);BX(14,.22,.1,shade(wall,.72),0,.11,-3.17);for(const x of[-5.4,5.4]){const w=BX(.2,6,9,shade(wall,.85),x,3,.9);w.rotation.y=x<0?.14:-.14}
    /* 의자 (앉는 사람은 +z, 등받이는 뒤) */
    const seat=DIN?0x8a3a2a:HOME?0xa8724a:0x3a4254;BX(.82,.12,.7,seat,DX,.68,DZ-.72);BX(.82,.85,.11,seat,DX,1.18,DZ-1.1);
    if(HOME||DIN)for(const a of[-.34,.34])for(const b of[-.98,-.45])BX(.08,.66,.08,0x7a4a2a,DX+a,.33,DZ+b);else{CY(.07,.07,.55,0x8a8a94,DX,.34,DZ-.72);for(let i=0;i<5;i++){const a=i*1.256;BX(.42,.06,.08,0x55555e,DX+Math.cos(a)*.2,.08,DZ-.72+Math.sin(a)*.2).rotation.y=-a;SP(.07,0x1a1a20,DX+Math.cos(a)*.4,.07,DZ-.72+Math.sin(a)*.4)}}
    if(DIN){   /* 고깃상 */
      BX(2.6,.12,1.0,0xc8945a,DX,.9,DZ);for(const a of[-1,1])for(const b of[-.38,.38])BX(.13,.84,.13,0x7a4a2a,DX+a*1.16,.42,DZ+b);
      CY(.4,.36,.1,0x3a3a42,DX,1.0,DZ+.06);CY(.33,.33,.03,0x18181c,DX,1.06,DZ+.06);for(const [a,b] of[[-.14,-.08],[.13,-.06],[0,.13]]){BX(.2,.05,.13,0xc87a4a,DX+a,1.1,DZ+.06+b)}
      for(const [a,c] of[[-.95,0x8ab84a],[-.6,0xd8483a],[.62,0xf0d060]]){CY(.14,.1,.07,0xf8f4ec,DX+a,.995,DZ+.2);CY(.1,.1,.04,c,DX+a,1.03,DZ+.2)}
      for(const a of[.92,1.12]){CY(.065,.065,.3,0x3a8a5a,DX+a,1.11,DZ-.12);CY(.028,.035,.11,0x3a8a5a,DX+a,1.31,DZ-.12)}}
    else if(HOME){   /* 식탁 */
      BX(2.3,.1,.95,0xd8a870,DX,.9,DZ);BX(2.1,.09,.75,0xa87848,DX,.81,DZ);for(const a of[-1,1])for(const b of[-.36,.36])BX(.11,.82,.11,0x8a5a34,DX+a*1.02,.41,DZ+b);
      CY(.24,.22,.025,0xfafaf6,DX-.02,.965,DZ+.14);BX(.24,.04,.22,0xd89a4a,DX-.02,1.0,DZ+.14);BX(.2,.012,.18,0xf2d488,DX-.02,1.025,DZ+.14);
      mug(0x3a7ac8,DX+.5,.95,DZ+.05);CY(.09,.08,.34,0xf4f8fa,DX+.82,1.12,DZ-.15);CY(.093,.093,.08,0x4a9ae8,DX+.82,1.12,DZ-.15);
      CY(.18,.11,.13,0xe86a6a,DX-.62,1.015,DZ);SP(.09,0xf0c050,DX-.62,1.07,DZ)}
    else{   /* 사무 책상 */
      BX(2.6,.09,.95,0xdcc096,DX,.9,DZ);BX(2.4,.6,.05,0xb89a72,DX,.55,DZ+.4);for(const a of[-1,1])BX(.09,.86,.85,0x8a8e98,DX+a*1.22,.43,DZ);
      {const g=new THREE.Group();g.position.set(DX-.92,.945,DZ-.02);g.rotation.y=.62;scene.add(g);BX(.72,.46,.05,0x22242c,0,.4,0,g);BX(.66,.4,.012,MB(0x5a8ac0),0,.4,-.032,g);BX(.66,.4,.012,0x3a3c46,0,.4,.032,g);BX(.09,.18,.06,0x4a4c56,0,.09,0,g);BX(.34,.03,.24,0x4a4c56,0,.015,0,g)}
      BX(.62,.035,.22,0x4a4e58,DX-.04,.965,DZ-.12);for(let i=0;i<3;i++)BX(.54,.012,.035,0xc8ccd4,DX-.04,.988,DZ-.18+i*.062);SP(.05,0x2a2c34,DX+.4,.97,DZ-.1).scale.y=.6;
      mug(id==='c2_coffee'?0xf4f4f4:0xd8483a,DX+.66,.945,DZ-.08);sheets(DX+.98,.945,DZ+.08,id==='c2_copier'?14:6);
      BX(.66,.16,.07,0x3a2a20,DX,1.02,DZ+.4);board(.6,.12,300,DX,1.02,DZ+.437,(g,w,h)=>{g.fillStyle='#f4e8c8';g.fillRect(0,0,w,h);g.fillStyle='#3a2a20';g.font="900 40px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(D.n.nm,w/2,h/2+2)})}
    if(id==='c3_drive'){
      sign('운전면허시험장','도로주행 접수','#1a5a9a',-3.0,2.55,-3.16);clock(10,0,-.55,2.95,-3.15);
      /* 창밖의 연습 코스와 연습차 */
      BX(3.0,1.9,.06,0xf8f6f0,2.55,1.95,-3.18);BX(2.84,1.74,.03,MB(0xa8dcf8),2.55,1.95,-3.14);BX(2.84,.6,.02,MB(0x6a6e78),2.55,1.38,-3.12);for(let i=0;i<4;i++)BX(.3,.05,.01,MB(0xffd447),1.5+i*.7,1.25,-3.1);
      BX(1.5,.34,.02,MB(0xf4f4f8),2.4,1.68,-3.09);BX(.85,.3,.02,MB(0xf4f4f8),2.3,1.98,-3.09);BX(.7,.2,.01,MB(0x3a4a5a),2.3,1.97,-3.075);BX(.36,.14,.02,MB(0xffd447),2.3,2.2,-3.09);for(const x of[1.9,2.9]){const w=CY(.18,.18,.03,MB(0x1a1a20),x,1.5,-3.07);w.rotation.x=Math.PI/2}
      for(const x of[1.3,3.8]){CY(.01,.14,.42,0xe8702a,x,.21,-2.4);BX(.34,.05,.34,0xe8702a,x,.025,-2.4)}
      plant(-3.9,-2.6,1.2)}
    else if(id==='c3_airport'){
      sign('마을국제공항','도쿄행 출발','#1a6a8a',-3.0,2.55,-3.16);clock(8,0,-.55,2.95,-3.15);
      BX(3.2,1.9,.06,0xf8f6f0,2.55,1.95,-3.18);BX(3.04,1.74,.03,MB(0x9ad8f8),2.55,1.95,-3.14);BX(1.9,.34,.02,MB(0xffffff),2.55,1.95,-3.1);BX(.3,.6,.02,MB(0x3a78d8),1.7,2.25,-3.09);BX(.8,.14,.02,MB(0x8a98b0),2.6,1.75,-3.085);for(let i=0;i<6;i++)BX(.12,.1,.01,MB(0x3a5a8a),2.1+i*.2,1.99,-3.085);BX(3.04,.3,.02,MB(0x8a92a4),2.55,1.23,-3.11);
      BX(.55,.75,.34,0xe8603a,2.3,.46,-1.5);BX(.38,.3,.05,0x2a2a32,2.3,.98,-1.5);for(const a of[-.2,.2])SP(.08,0x1a1a20,2.3+a,.08,-1.5);plant(-3.9,-2.6,1.2)}
    else if(id==='c3_market'){
      sign('스무 살 야시장','오늘 개장','#c83a2a',-3.0,2.55,-3.16);
      for(let i=0;i<22;i++)SP(.08,MB([0xffd447,0xff8a5a,0x8ae8ff,0xff8ac0][i%4]),-5+i*.48,3.55+Math.sin(i*.6)*.16,-3.1);
      BX(2.4,.95,.7,0x8a4a3a,2.7,.47,-2.6);BX(2.5,.08,.8,0xf0d8a8,2.7,.99,-2.6);for(const a of[-1.15,1.15])CY(.05,.05,2.5,0xc8ccd4,2.7+a,1.25,-2.6);for(let i=0;i<5;i++)BX(.52,.16,1.0,i%2?0xf8f4ec:0xe85a5a,1.66+i*.52,2.55,-2.55);
      for(const [x,c] of[[2.0,0xffb0d0],[2.7,0xff5a7a],[3.4,0x4ac8f0]]){CY(.02,.02,.3,0xe8d8b8,x,1.17,-2.5);SP(.2,c,x,1.45,-2.5)}}
    else if(id==='c3_idcard'){
      sign('마을 파출소','분실물 접수','#1a4a9a',-3.0,2.55,-3.16);clock(9,0,-.55,2.95,-3.15);win(.9,2.1,-3.17,true);
      /* 분실물 선반 */
      BX(1.8,.08,.5,0x8a6a48,3.0,1.0,-2.95);BX(1.8,.08,.5,0x8a6a48,3.0,1.8,-2.95);for(const a of[-.88,.88])BX(.08,2.2,.5,0x8a6a48,3.0+a,1.1,-2.95);
      [[2.4,0x5a3a2a],[3.0,0x3a78c8],[3.6,0xd8483a]].forEach(([x,c])=>{BX(.4,.3,.3,c,x,1.19,-2.9);BX(.36,.24,.3,0xc8a070,x,1.96,-2.9)});plant(-3.9,-2.6,1.2)}
    else if(id==='c3_movein'){
      sign('마을 부동산','입주 축하','#a85a1a',-3.0,2.55,-3.16);clock(11,0,-.55,2.95,-3.15);
      /* 동네 지도와 열쇠판 */
      BX(2.6,1.7,.05,0x8a6a48,1.0,2.0,-3.18);BX(2.44,1.54,.03,MB(0xd8e8c8),1.0,2.0,-3.15);for(let i=0;i<4;i++){BX(2.44,.07,.01,MB(0xf4f4f4),1.0,1.45+i*.36,-3.12);BX(.07,1.54,.01,MB(0xf4f4f4),.1+i*.6,2.0,-3.12)}SP(.09,MB(0xe84a3a),1.3,2.1,-3.1);
      BX(1.0,.9,.05,0x9a6a44,3.2,2.0,-3.18);for(let i=0;i<6;i++){SP(.06,0xf0c840,2.92+(i%3)*.28,2.2-Math.floor(i/3)*.4,-3.12);BX(.04,.16,.02,0xf0c840,2.92+(i%3)*.28,2.09-Math.floor(i/3)*.4,-3.12)}plant(-3.9,-2.6,1.2)}
    else if(DIN){
      sign('마을 숯불갈비','신입 환영 회식','#a82a1a',-3.0,2.55,-3.16);clock(7,0,2.0,2.9,-3.15);
      BX(14,1.0,.08,0x7a4a2a,0,.5,-3.17);
      [['삼겹살 14,000',.1,2.5],['냉면 8,000',3.2,2.2]].forEach(([s,x,y])=>{BX(1.7,.55,.05,0x5a2a1a,x,y,-3.18);board(1.6,.46,320,x,y,-3.14,(g,w,h)=>{g.fillStyle='#fff4d8';g.fillRect(0,0,w,h);g.fillStyle='#a82a1a';g.textAlign='center';g.textBaseline='middle';g.font="900 40px 'Noto Sans KR','Malgun Gothic',sans-serif";g.fillText(s,w/2,h/2+2,w-20)})});
      for(const x of[-3.6,3.4]){BX(1.6,.1,.9,0xc8945a,x,.85,-2.2);BX(.16,.82,.16,0x7a4a2a,x,.41,-2.2);CY(.3,.27,.1,0x3a3a42,x,.95,-2.2);CY(.065,.065,.3,0x3a8a5a,x+.55,1.05,-2.1)}
      for(let i=0;i<5;i++){const m=SP(.1,new THREE.MeshLambertMaterial({color:0xe8e8e8,transparent:true,opacity:.4,depthWrite:false}),DX,1.2,DZ);smokes.push(m)}}
    else if(id==='c2_dress'){
      sign('면접 D-DAY','아침 8시','#b8405a',-3.0,2.55,-3.16);win(.35,2.3,-3.17);clock(8,0,2.0,2.9,-3.15);
      /* 침대 · 옷장 · 널브러진 옷 */
      BX(1.7,.42,2.2,0x8a5a3a,-3.45,.21,-2.0);BX(1.6,.2,2.1,0xf4f0ea,-3.45,.5,-2.0);BX(1.62,.16,1.3,0x6a8ad8,-3.45,.65,-1.6).rotation.y=.06;BX(.9,.18,.45,0xffffff,-3.45,.68,-2.75);BX(1.75,1.0,.12,0x7a4a2a,-3.45,.6,-3.08);
      BX(1.4,2.6,.6,0xb8855a,3.0,1.3,-2.9);BX(.66,2.45,.05,0x9a6a44,2.65,1.3,-2.58);BX(.6,2.35,.02,0x5a3a26,3.35,1.3,-2.59);BX(.66,2.45,.05,0xa8744c,3.8,1.3,-2.3).rotation.y=1.25;
      CY(.012,.012,.56,0x8a8a90,3.35,2.15,-2.52).rotation.z=Math.PI/2;[0x233a6a,0xf2f2f2,0xc22a2a].forEach((c,i)=>BX(.15,.9,.08,c,3.17+i*.18,1.65,-2.52));
      [[1.9,-1.7,0xc8c0b0],[2.5,-.6,0x8a8e98],[-2.6,.2,0x4a7ac0]].forEach(([x,z,c],i)=>{BX(.55,.05,.38,c,x,.035,z).rotation.y=i*.8;BX(.26,.06,.5,c,x+.18,.06,z+.1).rotation.y=i*.8+.7})}
    else if(id==='c2_late'){
      sign('면접 10:00','지금 9시 20분','#b8405a',-3.0,2.55,-3.16);win(.35,2.3,-3.17);clock(9,20,2.0,2.9,-3.15);
      /* 현관문 · 신발장 · 겉옷걸이 */
      BX(1.45,2.75,.08,0x6a4630,3.0,1.37,-3.14);BX(1.25,2.55,.06,0x9a6c46,3.0,1.3,-3.08);for(const y of[.7,1.9])BX(.85,.8,.02,0x8a5e3c,3.0,y,-3.04);SP(.08,0xf0c840,2.52,1.3,-3.0);BX(1.6,.02,.8,0x6a6a74,3.0,.012,-2.6);
      BX(1.3,.65,.45,0xb8855a,-3.3,.33,-2.9);[[-3.7,0x141418],[-3.3,0xe8e8ee],[-2.9,0xc22a2a]].forEach(([x,c])=>{for(const d of[-.08,.08])BX(.12,.1,.3,c,x+d,.71,-2.85)});
      BX(1.0,.1,.06,0x7a4a2a,-3.9,2.0,-3.16);[0x5a6a4a,0x8a5a3a].forEach((c,i)=>{BX(.36,.85,.14,c,-4.15+i*.5,1.5,-3.1);SP(.05,0xf0c840,-4.15+i*.5,1.96,-3.08)})}
    else if(id==='c2_coffee'){
      sign('마을상사','첫 출근을 환영합니다','#8a5a2a',-3.0,2.55,-3.16);win(.35,2.3,-3.17,1);clock(9,0,2.0,2.9,-3.15);
      BX(1.9,.95,.6,0x8a6a4a,2.75,.47,-2.85);BX(2.0,.07,.68,0xe8e0d0,2.75,.98,-2.85);BX(.66,.72,.42,0x2a2a32,2.4,1.37,-2.9);BX(.5,.16,.03,0xc8ccd4,2.4,1.6,-2.68);SP(.035,MB(0x4aff8a),2.6,1.6,-2.65);CY(.07,.06,.14,0xf4f4f4,2.4,1.08,-2.66);
      [0,1,2].forEach(i=>CY(.085,.07,.18,[0xd8483a,0x3a78c8,0xf0b830][i],3.05+i*.22,1.11,-2.8));plant(-3.7,-2.6,1.25);
      for(const x of[-4.0,3.9]){BX(.1,1.5,1.6,0x8a9ab0,x,.75,-1.1);BX(.14,.08,1.64,0x6a7a90,x,1.52,-1.1)}}
    else{
      sign('회의 10:00','자료 3부 · 지금 9시 50분','#b83a2a',-3.0,2.55,-3.16);clock(9,50,1.45,2.75,-3.15);
      /* 말썽 복사기 */
      BX(1.5,1.05,.85,0xe4e4ea,2.55,.53,-2.55);BX(1.58,.18,.92,0x5a5a66,2.55,1.14,-2.55);BX(1.3,.12,.75,0xf4f4f8,2.55,1.3,-2.6).rotation.x=-.12;BX(.8,.07,.04,0x18181c,2.4,.85,-2.11);SP(.055,MB(0xff3a2a),3.1,.92,-2.11);
      BX(.5,.015,.45,0xfdfcf6,2.4,.82,-1.98).rotation.x=.35;for(const y of[.2,.48])BX(1.3,.025,.02,0x9a9aa4,2.55,y,-2.12);
      for(let i=0;i<5;i++){const m=SP(.14,new THREE.MeshLambertMaterial({color:0x8a8a92,transparent:true,opacity:.6,depthWrite:false}),2.55,1.5,-2.55);smokes.push(m)}
      [[1.5,-1.4,.3],[2.1,-.9,-.5],[3.2,-1.2,.9],[1.3,-2.0,1.4],[2.8,-.3,.1]].forEach(([x,z,r])=>BX(.4,.008,.52,0xfdfcf6,x,.012,z).rotation.y=r);
      BX(1.5,2.2,.5,0x9a9ea8,-3.8,1.1,-2.9);for(const y of[.55,1.15,1.75]){BX(1.38,.04,.44,0x6a6e78,-3.8,y,-2.86);[0x2a78d8,0xe84a3a,0x2a9a5a,0xf0b830].forEach((c,i)=>BX(.22,.42,.36,c,-4.3+i*.32,y+.23,-2.82))}}
  }
  /* ---- 중→고 5종 전용 무대 (대사에 맞춰 상황을 보여 준다) ---- */
  const C1=/^c1_/.test(id);let c1Tick=null;
  function c1Stage(){
    const lib=id==='c1_library',mus=id==='c1_museum',lab=id==='c1_lab';
    const wall=lib?0x3a446e:mus?0x8a4248:lab?0xdce8e4:0xece4d0,floor=lib?0x6a4a34:mus?0xb89a78:lab?0xaeb8be:0xc0966a;
    scene.background=new THREE.Color(shade(wall,.6));scene.fog.color.copy(scene.background);
    BX(16,.1,16,floor,0,-.05,0);for(let x=-7;x<7.5;x+=lab?1.1:.7)BX(.018,.006,12,shade(floor,.84),x,.004,0);
    BX(14,6,.2,wall,0,3,-3.3);BX(14,.22,.1,shade(wall,.7),0,.11,-3.17);for(const x of[-5.6,5.6]){const w=BX(.2,6,9,shade(wall,.82),x,3,.9);w.rotation.y=x<0?.14:-.14}
    const text=(g,s,x,y,px,col,max)=>{g.fillStyle=col;g.font="900 "+px+"px 'Noto Sans KR','Malgun Gothic',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y,max)};
    const blackboard=(x,lines)=>{BX(3.5,1.75,.07,0x8a6a42,x,2.35,-3.17);board(3.34,1.6,668,x,2.35,-3.12,(g,w,h)=>{g.fillStyle='#2a5a44';g.fillRect(0,0,w,h);lines.forEach(([s,y,px,c])=>text(g,s,w/2,y,px,c||'#f4f8f2',w-40))});BX(3.4,.07,.18,0x8a6a42,x,1.46,-3.08);[0xffffff,0xffd447,0xff8ab0].forEach((c,i)=>BX(.16,.035,.035,c,x-1.2+i*.22,1.515,-3.05))};
    /* 학생 책상·걸상 (yaw 방향을 보고 앉는다) */
    const desk=(x,z,yaw)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=yaw;scene.add(g);const W=0xc8955a,I=0x6a7078;
      BX(.6,.08,.56,W,0,.56,-.04,g);for(const a of[-.25,.25]){BX(.05,.54,.05,I,a,.27,-.26,g);BX(.05,.54,.05,I,a,.27,.18,g);BX(.05,.52,.05,I,a,.84,-.29,g)}BX(.6,.14,.05,W,0,1.03,-.29,g);
      BX(1.05,.07,.66,0xe0b878,0,.82,.62,g);for(const a of[-.46,.46])for(const b of[.36,.88])BX(.06,.8,.06,I,a,.4,b,g);BX(.95,.05,.5,I,0,.68,.62,g);return g};
    const sheet=(g,dx)=>{BX(.34,.012,.44,0xfdfcf6,dx||0,.865,.55,g);for(let i=0;i<4;i++)BX(.22,.004,.02,0x8a8a94,dx||0,.875,.42+i*.08,g);BX(.02,.02,.26,0xf0b830,(dx||0)+.24,.87,.54,g).rotation.y=.4};
    const who=(male,age,outfit,h)=>{let p=person({noProp:true,male,age,skin:0xf6d2b4,outfit});if(!p)p=fb(outfit.top);else fitPer(p,h||1.85);scene.add(p.g);return p};
    const put=(p,x,y,z,yaw)=>{p.g.position.set(x,y,z);p.g.rotation.y=yaw};
    const face=(x,z,tx,tz)=>Math.atan2(tx-x,tz-z);
    const gesture=(p,t,on)=>{if(on&&p.arms){p.arms[1].rotation.x=-1.55+Math.sin(t*8)*.2;p.arms[1].rotation.z=.15}};
    const uni=(m,i)=>({top:0xf2f2f2,jacket:[0x3a4a7a,0x3a4a7a,0x5a3a4a][i%3],tie:m?0x8a2a3a:null,ribbon:m?null:0xc83a5a,bottom:0x2a2e40,skirt:!m,shoe:0x2a2a30});

    if(id==='c1_paper'||id==='c1_proverb'){
      const prov=id==='c1_proverb';
      blackboard(-.5,prov?[['오늘의 속담',80,60,'#ffd447'],['호랑이도 제 말 하면 ○○',176,50],['소 잃고 ○○○ 고친다',262,50]]:[['중학교 마지막 수학 시험',76,54,'#ffd447'],['x + 7 = 12     3 × y = 27',176,50],['09:00 ~ 09:50   졸지 말 것!',262,40,'#c8f0d8']]);
      win(3.35,2.3,-3.17);clock(9,0,1.75,3.0,-3.15);
      if(prov){BX(1.0,1.2,.05,0x8a6a42,-3.55,2.3,-3.17);board(.92,1.12,230,-3.55,2.3,-3.13,(g,w,h)=>{g.fillStyle='#fff4d8';g.fillRect(0,0,w,h);text(g,'🐯',w/2,h*.42,130,'#2a1a10');text(g,'어흥',w/2,h*.83,48,'#c85a1a')})}
      /* 교탁 */
      BX(1.25,1.05,.6,0x8a5a36,-2.45,.53,-1.9);BX(1.4,.09,.72,0xb8855a,-2.45,1.09,-1.9);sheets(-2.6,1.14,-1.9,prov?3:12);
      const T=[-1.15,-1.6],H=[1.05,.55],hy=face(H[0],H[1],T[0]+.5,T[1]);
      const hd=desk(H[0],H[1],hy);if(!prov)sheet(hd);else{BX(.4,.05,.3,0x2a6a9a,.22,.88,.62,hd)}
      const mates=[[-2.0,.55,true],[2.75,-1.0,false]].map(([x,z,m],i)=>{const y=face(x,z,T[0],T[1]);const d=desk(x,z,y);sheet(d,-.1);const pp=who(m,16,uni(m,i),1.8);put(pp,x,.1,z,y);return pp});
      c1Tick=(t,sp,li,lt)=>{put(npc,T[0],0,T[1],face(T[0],T[1],H[0],H[1])*.6);pose(npc,'idle',t);gesture(npc,t,sp===0&&lt<1.8);
        put(me,H[0],.1,H[1],hy);
        if(prov&&li<2){pose(me,'sit',t);const n=Math.sin(t*1.8)*.08;if(me.head){me.head.rotation.x=.5+n;me.head.rotation.y=0;me.head.rotation.z=.38}if(me.arms){me.arms[0].rotation.x=me.arms[1].rotation.x=-1.15}}
        else{pose(me,'sit',t);if(me.head){me.head.rotation.z=0;me.head.rotation.y=-.35;if(!prov&&sp===1){const k=Math.sin(Math.min(1,lt/1.6)*Math.PI);me.head.rotation.x=-.3*k;if(me.arms){me.arms[0].rotation.x=-2.6*k-.35;me.arms[1].rotation.x=-2.6*k-.35}}}}
        mates.forEach((m,i)=>pose(m,'study',t+i*2.3));
        z.forEach((q,i)=>{const k=(t*.5+i/3)%1;q.visible=prov&&li<2;q.position.set(H[0]-.1+k*.55,1.7+k*.8,H[1]-.3);q.scale.setScalar(.16+k*.2)})};
      const z=[0,1,2].map(()=>{const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d');text(g,'Z',32,34,52,'#4a6ac8');const q=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),depthTest:false}));q.visible=false;scene.add(q);return q})}

    else if(lab){
      sign('과학실','수행평가 D-0','#1f7a6a',-3.0,2.6,-3.16);win(3.3,2.35,-3.17);
      BX(1.7,1.15,.05,0xfdfcf6,-.3,2.55,-3.17);board(1.62,1.08,405,-.3,2.55,-3.13,(g,w,h)=>{g.fillStyle='#fdfcf6';g.fillRect(0,0,w,h);text(g,'실험 순서',w/2,36,38,'#1f7a6a');const C=['#ff8a8a','#8ac8ff','#ffd447','#8ae8a8'];for(let r=0;r<4;r++)for(let c=0;c<9;c++){g.fillStyle=C[(r+c)%4];g.fillRect(12+c*43,74+r*46,38,40)}});
      /* 실험대 (선생님은 뒤에 선다) */
      const LX=-.85,LZ=-.55;BX(3.0,.86,.85,0x8a98a0,LX,.43,LZ);BX(3.2,.09,1.0,0x2e3a40,LX,.91,LZ);
      const glass=c=>new THREE.MeshLambertMaterial({color:c,transparent:true,opacity:.6,depthWrite:false});const bubbles=[];
      [[-2.0,0x8ae8c8],[-1.5,0xe8a0c8],[-.2,0xf0d060],[.3,0x8ab8ff]].forEach(([x,c],i)=>{CY(.07,.19,.28,glass(c),x,1.1,LZ+.05);CY(.06,.06,.18,glass(0xe0f4f8),x,1.33,LZ+.05);CY(.13,.175,.12,M(c),x,1.02,LZ+.05);for(let j=0;j<2;j++){const b=SP(.04,glass(c),x,1.4,LZ+.05);bubbles.push({b,x,o:i*.7+j*.5})}});
      /* 뒤쪽 실험대와 친구, 열린 개구리 통 */
      BX(1.5,.86,.6,0x8a98a0,2.6,.43,-2.5);BX(1.6,.08,.7,0x2e3a40,2.6,.9,-2.5);BX(.7,.45,.5,glass(0xbfe4f4),2.4,1.17,-2.5);BX(.72,.04,.52,0x5a6a72,2.75,1.46,-2.5).rotation.z=.6;CY(.09,.09,.22,glass(0x8ae84a),3.0,1.05,-2.45);
      const mate=who(false,16,{top:0xffffff,jacket:0xf4f4f4,bottom:0x2a2e40,skirt:false,shoe:0x2a2a30},1.75);
      const frog=new THREE.Group();scene.add(frog);{const G1=0x4aa83a;const b=SP(.17,G1,0,.13,0,frog);b.scale.set(1,.75,1.2);const hh=SP(.11,G1,0,.22,.16,frog);for(const a of[-1,1]){SP(.05,0xf4f8e8,a*.07,.3,.18,frog);SP(.025,0x141410,a*.07,.31,.22,frog);const l=SP(.08,0x3a8a2a,a*.17,.07,-.08,frog);l.scale.set(.8,.6,1.6);SP(.05,0x3a8a2a,a*.13,.03,.2,frog)}SP(.09,0xc8e890,0,.11,.13,frog)}
      const H=[1.55,.15],T=[-2.95,-.35];
      c1Tick=(t,sp,li,lt)=>{put(npc,T[0],0,T[1],.75);pose(npc,'idle',t);gesture(npc,t,sp===0&&lt<1.8);
        put(me,H[0],0,H[1],face(H[0],H[1],T[0],T[1]));pose(me,'idle',t+1);gesture(me,t,sp===1&&lt<1.2);
        put(mate,2.55,0,-1.65,Math.PI);pose(mate,'stir',t);
        bubbles.forEach(q=>{const k=(t*.6+q.o)%1;q.b.position.set(q.x+Math.sin(k*9)*.03,1.42+k*.55,LZ+.05);q.b.scale.setScalar(.5+k*.8);q.b.visible=k<.9});
        const c=(t*.22)%1,hop=(t*1.6)%1,fx=-2.5+c*5.4;frog.position.set(fx,Math.sin(hop*Math.PI)*.45,.95+Math.sin(c*6)*.2);frog.rotation.y=Math.PI/2}}

    else if(mus){
      BX(3.0,.62,.05,0xf0e4c8,-3.0,3.05,-3.17);board(2.9,.55,580,-3.0,3.05,-3.13,(g,w,h)=>{g.fillStyle='#f0e4c8';g.fillRect(0,0,w,h);text(g,'우리 역사관 · 한국사 현장학습',w/2,h/2+3,40,'#6a2a20',w-30)});
      const glass=new THREE.MeshLambertMaterial({color:0xd8f0ff,transparent:true,opacity:.22,depthWrite:false});
      const stand=(x,z,era,empty)=>{BX(.95,.95,.7,0x5a3a2a,x,.47,z);BX(1.05,.08,.8,0xd8c8a0,x,.99,z);BX(.9,.85,.66,glass,x,1.46,z);BX(.96,.05,.72,0x8a6a42,x,1.91,z);
        board(.66,.2,330,x,.66,z+.356,(g,w,h)=>{g.fillStyle='#f4e8c8';g.fillRect(0,0,w,h);text(g,era,w/2,h/2+2,56,'#4a2a1a')});
        if(empty)board(.4,.4,128,x,1.42,z,(g,w,h)=>text(g,'?',w/2,h/2,100,'#ffd447'))};
      stand(-3.3,-2.4,'고조선',false);stand(-1.6,-2.6,'삼국',true);stand(1.6,-2.6,'고려',true);stand(3.3,-2.4,'조선',false);
      CY(.24,.32,.4,0x7cbfa4,-3.3,1.23,-2.4);CY(.14,.2,.14,0x7cbfa4,-3.3,1.49,-2.4);CY(.1,.17,.2,0xf4f4f0,3.3,1.13,-2.4);SP(.25,0xf4f4f0,3.3,1.38,-2.4).scale.y=.95;CY(.1,.11,.16,0xf4f4f0,3.3,1.65,-2.4);
      for(const x of[-.55,.55]){BX(.14,2.2,.03,0x3a2a1a,x,1.9,-3.15)}BX(.95,1.9,.02,0xe8dcc0,0,1.9,-3.14);board(.85,1.75,200,0,1.9,-3.12,(g,w,h)=>{g.fillStyle='#e8dcc0';g.fillRect(0,0,w,h);['歷','史','館'].forEach((c,i)=>text(g,c,w/2,80+i*128,104,'#2a1a10'))});
      /* 다리가 생겨 달아나는 유물들 */
      const runner=(make)=>{const g=new THREE.Group();scene.add(g);const b=new THREE.Group();b.position.y=.3;g.add(b);make(b);const legs=[-.09,.09].map(x=>{const l=new THREE.Group();l.position.set(x,.3,0);g.add(l);CY(.035,.03,.26,0x3a2a1a,0,-.13,0,l);BX(.09,.05,.15,0x2a1a10,0,-.27,.04,l);return l});
        for(const a of[-.07,.07]){SP(.045,0xffffff,a,.25,.2,b);SP(.022,0x140c08,a,.25,.24,b)}return{g,b,legs}};
      const R=[runner(b=>{CY(.2,.14,.3,0x7cbfa4,0,.17,0,b);CY(.11,.18,.1,0x7cbfa4,0,.37,0,b);CY(.13,.1,.06,0x5a9a84,0,.45,0,b)}),runner(b=>{const c=CY(.14,.2,.34,0xd8a830,0,.2,0,b);for(let i=0;i<3;i++)SP(.05,0xf0c850,(i-1)*.09,.45,0,b);CY(.16,.16,.04,0xf0c850,0,.38,0,b)})];
      const H=[1.15,.3],T=[-1.3,-.6];
      c1Tick=(t,sp,li,lt)=>{put(npc,T[0],0,T[1],face(T[0],T[1],H[0],H[1])*.55);pose(npc,'idle',t);if(sp===0&&npc.arms){const k=Math.sin(t*9);npc.arms[0].rotation.x=-2.3+k*.35;npc.arms[1].rotation.x=-2.3-k*.35}
        put(me,H[0],0,H[1],face(H[0],H[1],T[0],T[1]));pose(me,'idle',t+1);gesture(me,t,sp===1&&lt<1.2);
        R.forEach((r,i)=>{const c=(t*(.17+i*.04)+i*.5)%1,dir=i?-1:1,x=(c*9-4.5)*dir,z=i?-1.5:1.35;r.g.position.set(x,Math.abs(Math.sin(t*11+i))*.08,z);r.g.rotation.y=dir*.9;r.legs.forEach((l,j)=>l.rotation.x=Math.sin(t*14+j*Math.PI)*.7)})}}

    else{   /* 도서관: 밤, 사서 선생님 몰래 책장 뒤에 숨는다 */
      scene.children.forEach(o=>{if(o.isLight)o.intensity*=.62});
      const cols=[0xd86a5a,0x5a9ad8,0xe8c050,0x6ab87a,0x9a7ab0];let n=0;
      const books=(x0,x1,y,z)=>{let x=x0;while(x<x1-.12){const w=.1+((n*37)%5)*.022,h=.34+((n*53)%4)*.045;BX(w,h,.26,cols[(n*3)%5],x+w/2,y+h/2,z);x+=w+.015;n++}};
      for(const cx of[-3.2,3.2]){BX(2.2,3.6,.34,0x4a2e1e,cx,1.8,-3.0);for(let r=0;r<5;r++){BX(2.1,.07,.4,0x7a5232,cx,.25+r*.68,-2.86);books(cx-1.0,cx+1.0,.29+r*.68,-2.8)}}
      BX(2.0,2.1,.08,0xc8b090,0,2.25,-3.17);BX(1.82,1.92,.03,MB(0x1a2450),0,2.25,-3.12);SP(.25,MB(0xfff4c0),.45,2.72,-3.1);[[-.6,2.9],[-.3,2.45],[.1,3.0],[-.55,1.8],[.6,1.95]].forEach(([x,y])=>SP(.025,MB(0xffffff),x,y,-3.09));BX(.05,1.92,.02,0xc8b090,0,2.25,-3.08);BX(1.82,.05,.02,0xc8b090,0,2.25,-3.08);
      clock(10,0,1.55,3.2,-3.15);
      /* 대출대 */
      BX(1.7,.9,.7,0x6a4226,-1.9,.45,-1.5);BX(1.85,.09,.82,0x9a6a40,-1.9,.94,-1.5);CY(.11,.13,.05,0xb89a40,-2.35,1.01,-1.5);CY(.02,.02,.3,0xb89a40,-2.35,1.18,-1.5);BX(.4,.15,.22,0x2a8a5a,-2.35,1.38,-1.5);BX(.34,.02,.16,MB(0xfff6c0),-2.35,1.3,-1.5);sheets(-1.5,.99,-1.45,4);
      const lamp=new THREE.PointLight(0xffd890,.9,5);lamp.position.set(-2.3,1.6,-1.1);scene.add(lamp);
      /* 앞쪽 낮은 책장: 내가 숨는 곳 */
      BX(1.5,1.06,.34,0x5a3824,1.6,.53,.85);BX(1.62,.07,.44,0x8a5c38,1.6,1.1,.85);for(const y of[.1,.58]){BX(1.4,.05,.38,0x8a5c38,1.6,y,.9);books(.95,2.25,y+.03,.95)}
      const lan=new THREE.Group();scene.add(lan);BX(.2,.26,.2,MB(0xffe08a),0,0,0,lan);BX(.24,.05,.24,0x3a2a1a,0,.16,0,lan);BX(.24,.05,.24,0x3a2a1a,0,-.16,0,lan);const ll=new THREE.PointLight(0xffc860,1.1,4.5);lan.add(ll);
      const q=board(.6,.6,128,0,0,0,(g,w,h)=>text(g,'?',w/2,h/2,110,'#ffd447'));
      const H=[.74,.32],T=[-.75,-.7];
      c1Tick=(t,sp,li,lt)=>{const look=sp===0,yaw=look?face(T[0],T[1],H[0],H[1])*.8:Math.sin(t*.9)*.7-.2;put(npc,T[0],0,T[1],yaw);pose(npc,'idle',t);if(npc.arms){npc.arms[1].rotation.x=-1.25;npc.arms[1].rotation.z=.1}
        lan.position.set(T[0]+Math.sin(yaw)*.55-Math.cos(yaw)*.34,1.02,T[1]+Math.cos(yaw)*.55+Math.sin(yaw)*.34);
        put(me,H[0],0,H[1],face(H[0],H[1],T[0],T[1]));pose(me,'idle',t);me.g.rotation.z=look||li===2?-.1:0;if(me.head)me.head.rotation.y=Math.sin(t*1.6)*.12;
        q.visible=look;q.position.set(T[0]+.35,2.35+Math.sin(t*5)*.05,T[1])}}
  }
  if(C2)c2Set();else if(!C1){
  /* 방 / 바깥 */
  BX(16,.1,16,D.f,0,-.05,0);
  if(!out){
    BX(12,6,.2,D.w,0,3,-4.2);
    const sw=BX(.2,6,10,shade(D.w,.8),-5.2,3,0.6);sw.rotation.y=.18;const sw2=BX(.2,6,10,shade(D.w,.8),5.2,3,0.6);sw2.rotation.y=-.18;
    BX(12,.3,.3,shade(D.w,.7),0,.15,-4.05);   // 걸레받이
    if(D.sh){[1.9,3.0].forEach((y,r)=>{BX(6.6,.08,.5,0x9a7a5a,0,y,-3.85);let x=-3.1;while(x<3.1){const w=.24+Math.random()*.22,h=.42+Math.random()*.32;BX(w,h,.34,D.sh[(Math.random()*D.sh.length)|0],x+w/2,y+.04+h/2,-3.8);x+=w+.04+Math.random()*.06}})}
  }else{
    /* 바깥: 하늘·먼 언덕·울타리 */
    const sky=BX(60,20,.2,MB(shade(D.w,1.25)),0,8,-18);
    for(let i=0;i<7;i++){const h=SP(3+Math.random()*3,shade(D.f,.85+Math.random()*.15),-18+i*6,-1,-14-Math.random()*3);h.scale.y=.5}
    for(let x=-6;x<=6;x+=1.2){BX(.12,1,.12,0xe8e0d0,x,.5,-4.2)}BX(13,.1,.06,0xe8e0d0,0,.75,-4.2);BX(13,.1,.06,0xe8e0d0,0,.4,-4.2);
    for(let i=0;i<5;i++){const x=(i<2?-1:1)*(3.6+Math.random()*2),z=-2.5-Math.random()*3;CY(.12,.16,1.4,0x6a4a2a,x,.7,z);SP(.9,shade(D.f,.8),x,1.9,z)}
  }
  /* 간판 */
  if(D.sign){const cv=document.createElement('canvas');cv.width=512;cv.height=200;const g=cv.getContext('2d');g.fillStyle='#fbf8f2';g.fillRect(0,0,512,200);g.fillStyle=D.sc||'#2a6a4a';g.fillRect(0,0,512,14);g.textAlign='center';g.font="900 64px 'Noto Sans KR','Malgun Gothic',sans-serif";g.fillText(D.sign,256,104,480);g.fillStyle='#6a6a6a';g.font="700 34px 'Noto Sans KR','Malgun Gothic',sans-serif";g.fillText(D.sub||'',256,160,480);
    const tx=new THREE.CanvasTexture(cv);const pl=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.25),new THREE.MeshBasicMaterial({map:tx}));pl.position.set(-2.6,out?2.5:4.4,out?-3.9:-4.08);if(out){BX(.12,2,.12,0x6a4a2a,-3.6,1,-4);BX(.12,2,.12,0x6a4a2a,-1,1,-4);pl.position.z=-3.92}scene.add(pl);
    const bd=BX(3.3,1.35,.06,shade(D.cb,1),pl.position.x,pl.position.y,pl.position.z-.04)}
  /* 카운터 */
  const CZ=.1;BX(5.6,1.0,1.0,D.cb,0,.5,CZ);BX(5.9,.1,1.2,D.c,0,1.05,CZ);
  /* 소품 */
  const props=D.p||[];const px=[-1.9,-1.05,1.05,1.9];
  props.forEach((k,i)=>{const g=new THREE.Group();g.position.set(px[i%4]+(i>=4?.4:0),1.1,CZ-.05);scene.add(g);prop(k,g,D)});
  function prop(k,g,D){const a=D.sc?new THREE.Color(D.sc).getHex():0xc83a3a;
    switch(k){
    case 'cup':CY(.13,.11,.26,0xffffff,0,.13,0,g);CY(.11,.11,.02,0x5a3a20,0,.255,0,g);break;
    case 'screen':BX(.9,.56,.05,0x1a1a1a,0,.42,0,g);BX(.82,.48,.02,MB(0x3a6a9a),0,.42,.03,g);BX(.08,.16,.08,0x2a2a2a,0,.08,0,g);BX(.3,.02,.2,0x2a2a2a,0,.01,0,g);g.rotation.y=(g.position.x<0?.25:-.25);break;
    case 'book':for(let j=0;j<3;j++){BX(.5,.08,.36,[0x8a2a2a,0x2a4a7a,0x3a6a3a][j],0,.04+j*.085,0,g).rotation.y=j*.2-.2}break;
    case 'paper':for(let j=0;j<4;j++)BX(.42,.015,.56,0xfafaf4,0,.01+j*.018,0,g).rotation.y=j*.15;break;
    case 'trophy':CY(.16,.1,.08,0x5a3a20,0,.04,0,g);CY(.04,.04,.2,0xe8c040,0,.18,0,g);CY(.2,.08,.26,0xe8c040,0,.41,0,g);break;
    case 'ball':SP(.2,a,0,.2,0,g);break;
    case 'flag':CY(.02,.02,.9,0x8a8a8a,0,.45,0,g);BX(.5,.32,.02,a,.25,.72,0,g);CY(.12,.12,.04,0x4a4a4a,0,.02,0,g);break;
    case 'mic':CY(.1,.12,.04,0x2a2a2a,0,.02,0,g);CY(.015,.015,.6,0x6a6a6a,0,.32,0,g);SP(.07,0x8a8a8a,0,.66,0,g);break;
    case 'headset':{const t=new THREE.Mesh(new THREE.TorusGeometry(.16,.025,8,20,Math.PI),M(0x2a2a2a));t.position.y=.2;g.add(t);BX(.08,.14,.12,0x2a2a2a,-.16,.18,0,g);BX(.08,.14,.12,0x2a2a2a,.16,.18,0,g)}break;
    case 'lamp':CY(.12,.14,.06,0x4a4a4a,0,.03,0,g);CY(.02,.02,.4,0x4a4a4a,0,.23,0,g);CY(.08,.18,.18,0xe8c050,0,.48,0,g);SP(.06,MB(0xfff0b0),0,.42,0,g);break;
    case 'candle':for(let j=0;j<3;j++){CY(.05,.05,.25+j*.07,0xf4ecd8,(j-1)*.16,.13+j*.035,0,g);SP(.035,MB(0xffb040),(j-1)*.16,.3+j*.07,0,g)}break;
    case 'plant':CY(.13,.1,.22,0xc8784a,0,.11,0,g);SP(.2,0x4a8a3a,0,.36,0,g);SP(.14,0x5a9a4a,.1,.48,.04,g);break;
    case 'flower':CY(.07,.09,.24,0xe8e8f0,0,.12,0,g);for(let j=0;j<5;j++)SP(.06,[0xe84a6a,0xffd447,0xff8ab0][j%3],Math.cos(j*1.3)*.08,.32+Math.sin(j)*.04,Math.sin(j*1.3)*.08,g);break;
    case 'bottle':CY(.08,.08,.4,0x3a1a20,0,.2,0,g);CY(.03,.05,.14,0x3a1a20,0,.47,0,g);BX(.1,.12,.01,0xf4ecd8,0,.2,.08,g);break;
    case 'glass':CY(.07,.03,.12,new THREE.MeshLambertMaterial({color:0xe8e8f8,transparent:true,opacity:.6}),0,.24,0,g);CY(.01,.01,.14,0xe8e8f8,0,.09,0,g);CY(.06,.06,.01,0xe8e8f8,0,.01,0,g);CY(.06,.05,.05,0x8a1a2a,0,.22,0,g);break;
    case 'map':BX(.8,.01,.56,0xe8d8a8,0,.01,0,g);BX(.3,.012,.04,a,.05,.02,.05,g);SP(.03,a,.2,.02,-.1,g);break;
    case 'radio':BX(.4,.24,.18,0x3a4a2a,0,.12,0,g);CY(.01,.01,.4,0x2a2a2a,.14,.44,0,g);BX(.08,.08,.02,MB(0x7aff7a),-.1,.15,.1,g);break;
    case 'ammo':BX(.5,.26,.26,0x4a5a2a,0,.13,0,g);BX(.52,.04,.28,0x3a4a1a,0,.27,0,g);break;
    case 'medkit':BX(.42,.26,.24,0xf4f4f4,0,.13,0,g);BX(.16,.04,.25,0xd83a3a,0,.13,0,g);BX(.04,.16,.25,0xd83a3a,0,.13,0,g);break;
    case 'helmet':{const h=SP(.2,a,0,.08,0,g);h.scale.y=.75;BX(.42,.03,.3,a,0,.04,.02,g)}break;
    case 'wrench':BX(.5,.04,.08,0x9a9aa0,0,.03,0,g).rotation.y=.4;break;
    case 'gauge':CY(.18,.18,.06,0xe8e8e8,0,.25,0,g).rotation.x=Math.PI/2;BX(.02,.12,.02,0xd83a3a,0,.28,.04,g).rotation.z=.6;BX(.06,.16,.06,0x5a5a5a,0,.08,0,g);break;
    case 'shovel':BX(.04,.7,.04,0x7a5a3a,0,.35,0,g).rotation.z=.5;BX(.18,.22,.03,0x8a8a90,.18,.05,0,g).rotation.z=.5;break;
    case 'basket':CY(.24,.18,.22,0xb08a4a,0,.11,0,g);for(let j=0;j<5;j++)SP(.07,0xe8c040,Math.cos(j)*.1,.24,Math.sin(j)*.1,g);break;
    case 'bag':CY(.18,.22,.36,0xc8a878,0,.18,0,g);for(let j=0;j<4;j++)SP(.05,0x5a3a1a,Math.cos(j*1.7)*.08,.37,Math.sin(j*1.7)*.08,g);break;
    case 'grinder':BX(.24,.3,.24,0x2a2a2a,0,.15,0,g);CY(.1,.06,.2,new THREE.MeshLambertMaterial({color:0xd8d8e0,transparent:true,opacity:.7}),0,.4,0,g);break;
    case 'glove':{const s=SP(.16,0x8a5a2a,0,.12,0,g);s.scale.set(1.2,.7,1)}break;
    case 'bat':BX(.07,.07,.9,0xc99a5a,0,.04,0,g).rotation.y=.9;break;
    case 'tray':BX(.6,.03,.4,0x9a9aa0,0,.02,0,g);CY(.06,.05,.12,0xffffff,-.12,.09,0,g);CY(.06,.05,.12,0xffffff,.12,.09,0,g);break;
    case 'pot':CY(.24,.22,.3,0x9a9aa0,0,.15,0,g);CY(.25,.25,.03,0x7a7a80,0,.31,0,g);break;
    case 'pan':CY(.22,.2,.06,0x2a2a2a,0,.03,0,g);BX(.4,.03,.05,0x2a2a2a,.38,.05,0,g);break;
    case 'knife':BX(.34,.012,.06,0xd8d8e0,0,.01,0,g);BX(.14,.03,.05,0x2a2a2a,-.24,.015,0,g);break;
    case 'pen':BX(.02,.02,.3,0x2a2a2a,0,.02,0,g).rotation.y=.6;BX(.4,.01,.3,0xffffff,.1,.005,0,g);break;
    case 'rattle':CY(.02,.02,.3,0xffd447,0,.15,0,g);SP(.1,0xff8a8a,0,.34,0,g);break;
    case 'toy':BX(.18,.18,.18,0x8ad0ff,-.1,.09,0,g);BX(.18,.18,.18,0xffd447,.1,.09,0,g);BX(.18,.18,.18,0xa8e88a,0,.27,0,g);break;
    case 'clap':BX(.4,.3,.03,0x1a1a1a,0,.15,0,g);BX(.42,.07,.035,0xe8e8e8,0,.33,0,g).rotation.z=-.2;break;
    case 'camera':BX(.32,.22,.2,0x2a2a2a,0,.11,0,g);CY(.07,.07,.14,0x1a1a1a,0,.12,.14,g).rotation.x=Math.PI/2;break;
    case 'stamp':CY(.07,.09,.12,0x8a2a2a,0,.06,0,g);SP(.05,0x5a3a2a,0,.16,0,g);BX(.36,.01,.26,0xfafaf4,.26,.005,0,g);break;
    case 'scale':CY(.02,.02,.5,0xc8a040,0,.25,0,g);BX(.5,.02,.02,0xc8a040,0,.5,0,g);CY(.09,.07,.03,0xc8a040,-.24,.38,0,g);CY(.09,.07,.03,0xc8a040,.24,.38,0,g);break;
    case 'mirror':{const fr=CY(.24,.24,.04,0xc8a050,0,.34,0,g);fr.rotation.x=Math.PI/2;const gl=CY(.2,.2,.045,0xd8e8f4,0,.34,0,g);gl.rotation.x=Math.PI/2;BX(.06,.12,.06,0xc8a050,0,.06,0,g)}break;
    case 'scissors':BX(.3,.015,.04,0xd8d8e0,0,.01,0,g).rotation.y=.3;BX(.3,.015,.04,0xd8d8e0,0,.02,0,g).rotation.y=-.3;break;
    case 'cone':CY(.02,.16,.4,0xf07a2a,0,.2,0,g);CY(.11,.11,.06,0xffffff,0,.22,0,g);break;
    case 'crown':CY(.16,.16,.12,0xe8c040,0,.06,0,g);for(let j=0;j<5;j++)SP(.035,0xe8c040,Math.cos(j*1.26)*.15,.15,Math.sin(j*1.26)*.15,g);break;
    case 'box':BX(.4,.3,.3,0xb08a5a,0,.15,0,g);break;
    case 'bowl':CY(.2,.12,.12,0x6a4a2a,0,.06,0,g);CY(.17,.17,.01,0xd8f0ff,0,.11,0,g);break;
    case 'card':for(let j=0;j<3;j++)BX(.16,.01,.24,j===1?0xd83a3a:0xfafaf4,(j-1)*.12,.01+j*.005,0,g).rotation.y=(j-1)*.3;break;
    case 'hat':CY(.2,.2,.02,0x1a1a1a,0,.01,0,g);CY(.13,.13,.3,0x1a1a1a,0,.16,0,g);CY(.135,.135,.05,0xc83a5a,0,.06,0,g);break;
    case 'telescope':CY(.06,.09,.6,0xe8e8f0,0,.4,0,g).rotation.z=.8;CY(.02,.02,.3,0x4a4a4a,0,.15,0,g);break;
    case 'sample':for(let j=0;j<3;j++)CY(.04,.04,.24,new THREE.MeshLambertMaterial({color:[0x4ae8e8,0xe8b030,0x8ae84a][j],transparent:true,opacity:.75}),(j-1)*.11,.12,0,g);break;
    case 'drill':CY(.05,.05,.7,0x9a9aa0,0,.35,0,g);BX(.2,.2,.2,0xe84a2a,0,.7,0,g);break;
    case 'note':for(let j=0;j<3;j++)BX(.3,.01,.42,0xfafaf4,(j-1)*.05,.01+j*.012,0,g).rotation.y=(j-1)*.15;break;
    case 'speaker':BX(.32,.44,.28,0x1a1a1a,0,.22,0,g);CY(.1,.1,.02,0x3a3a3a,0,.28,.15,g).rotation.x=Math.PI/2;CY(.05,.05,.02,0x3a3a3a,0,.1,.15,g).rotation.x=Math.PI/2;break;
    case 'apple':SP(.12,0xd83a3a,0,.12,0,g);BX(.02,.06,.02,0x5a3a1a,0,.26,0,g);break;
    case 'chalk':BX(.4,.04,.12,0x7a5a3a,0,.02,0,g);for(let j=0;j<3;j++)CY(.015,.015,.14,[0xffffff,0xffd447,0xff8ab0][j],(j-1)*.08,.055,0,g).rotation.z=Math.PI/2;break;
    case 'calc':BX(.24,.03,.32,0x2a2a2a,0,.015,0,g);BX(.2,.01,.08,MB(0xa8d8a8),0,.035,-.1,g);break;
    case 'axe':BX(.05,.7,.05,0x8a5a2a,0,.35,0,g).rotation.z=.4;BX(.22,.16,.03,0xc83a2a,.16,.66,0,g);break;
    case 'palette':{const p=CY(.26,.26,.02,0xd8b888,0,.01,0,g);p.scale.z=.7;[0xe84a4a,0x4a8ae8,0xffd447,0x4ac87a].forEach((c,j)=>SP(.04,c,Math.cos(j*1.2)*.15,.03,Math.sin(j*1.2)*.1,g))}break;
    case 'brush':for(let j=0;j<3;j++)CY(.012,.012,.42,0x8a5a2a,(j-1)*.04,.2,0,g).rotation.z=(j-1)*.15;CY(.12,.1,.18,0xe8e8f0,0,.09,0,g);break;
    case 'easel':BX(.04,.8,.04,0x8a6a4a,-.15,.4,0,g).rotation.z=-.15;BX(.04,.8,.04,0x8a6a4a,.15,.4,0,g).rotation.z=.15;BX(.4,.32,.02,0xfafaf4,0,.55,.03,g);break;
    default:BX(.3,.3,.3,0xb08a5a,0,.15,0,g)}}
  }
  /* 인물 */
  function person(o){if(!W3.person)return null;try{return W3.person(o)}catch(e){return null}}
  const pose=(p,n,t)=>{try{W3.pose&&W3.pose(p,n,t)}catch(e){}};
  function fitPer(p,h){const hb=new THREE.Box3().setFromObject(p.g),H=Math.max(1.2,hb.max.y-hb.min.y);p.g.scale.multiplyScalar(h/H)}
  function fb(top){const g=new THREE.Group();BX(.5,.9,.34,top,0,.9,0,g);BX(.36,.36,.36,0xffdcc0,0,1.55,0,g);return{g}}
  const MECO={t2_acrobat:'곡예사',t2_actor:'배우',t2_agent:'상담원',t2_arch:'고고학자',t2_barista:'바리스타',t2_baseball:'야구선수',t2_basketball:'농구선수',t2_blend:'가짜 식품업자',t2_cabin:'승무원',t2_cook:'요리',t2_creator:'크리에이터',t2_cult:'교주',t2_daycare:'어린이집 교사',t2_dent:'치과의사',t2_designer:'디자이너',t2_dev:'개발자',t2_diplomat:'외교관',t2_eng:'엔지니어',t2_farm:'농부',t2_film:'영화감독',t2_fin:'금융인',t2_fire:'소방관',t2_guide:'여행 가이드',t2_hair:'미용사',t2_hanmed:'한의사',t2_heavy:'건축·정비',t2_idol:'아이돌',t2_king:'지역의 왕',t2_lawyer:'법조인',t2_magic:'마술사',t2_merc:'불법 용병',t2_missk:'미스코리아',t2_monk:'스님',t2_nasa:'NASA 연구원',t2_nco:'부사관',t2_ocean:'해양 탐사원',t2_odds:'승부조작 브로커',t2_officer:'장교',t2_organ:'장기매매 브로커',t2_painter:'화가·사진작가',t2_pastor:'목사',t2_pharm:'약사',t2_piano:'피아니스트',t2_pilot:'전투기 조종사',t2_polar:'극지 연구원',t2_police:'경찰관',t2_politician:'정치인',t2_progamer:'프로게이머',t2_psy:'정신과 의사',t2_rapper:'래퍼',t2_reporter:'기자',t2_scam:'로맨스 스캠 사기꾼',t2_sf:'특수부대',t2_singer:'가수',t2_soccer:'축구선수',t2_spy:'정보요원',t2_swim:'수영선수',t2_tax:'회계·세무사',t2_teacher:'교사',t2_tomb:'도굴·밀렵꾼',t2_vet:'수의사',t2_voice:'보이스피싱 총책',t2_wine:'소믈리에',t2_wreck:'사이버 렉카'},PACO={t2_arch:'고고학자',t2_agent:'상담원',t2_barista:'바리스타',t2_cabin:'승무원',t2_cook:'요리',t2_daycare:'어린이집 교사',t2_dev:'개발자',t2_film:'영화감독',t2_fire:'소방관',t2_hair:'미용사',t2_heavy:'건축·정비',t2_monk:'스님',t2_nasa:'NASA 연구원',t2_nco:'장교',t2_pilot:'전투기 조종사',t2_polar:'극지 연구원',t2_police:'경찰관',t2_rapper:'래퍼',t2_reporter:'기자',t2_sf:'특수부대',t2_spy:'정보요원',t2_teacher:'교사',t2_wine:'소믈리에'};
  let me=person({costume:MECO[id],noProp:true,male,age:/^c1/.test(id)?16:/^c3/.test(id)?20:Math.max(24,Math.min(50,SS.age||30)),skin:look&&look.skin?look.skin:0xffdcc0,hair:look&&look.hair?look.hair:undefined,look,outfit:id==='c2_late'||id==='c2_coffee'||id==='c2_copier'||id==='c2_dinner'?{top:0xf2f2f2,jacket:0x233a6a,bottom:0x202028,shoe:0x141418,skirt:false,tie:male?0x1c3a7a:null,ribbon:male?null:0x1c3a7a}:id==='c2_dress'?{top:0x9ad0e8,bottom:0x9ad0e8,jacket:null,tie:null,ribbon:null,skirt:false,shoe:0xf0a0b8}:Object.assign({},SS.outfit||{})});
  if(!me)me=fb(0x2a3a5a);else fitPer(me,1.85);me.g.position.set(.62,0,2.3);me.g.rotation.y=Math.PI;scene.add(me.g);
  const N=D.n||{};const nOut={top:N.top||0xffffff,bottom:N.bottom||0x3a3a4a};if(N.jacket)nOut.jacket=N.jacket;if(N.tie)nOut.tie=N.tie;if(N.cap)nOut.cap=N.cap;if(N.helmet)nOut.helmet=N.helmet;if(N.bald)nOut.bald=true;if(/^c[23]/.test(id))Object.assign(nOut,{jacket:null,tie:null,ribbon:null,skirt:false});
  let npc=person({costume:PACO[id],noProp:true,male:!!N.male,age:N.bald?60:id==='c2_dinner'?53:id==='c2_copier'?36:/^c3/.test(id)?45:/^c2/.test(id)?24:42,skin:0xf6d2b4,outfit:nOut});
  if(!npc)npc=fb(N.top||0xffffff);else fitPer(npc,1.85);if(/^c[12]/.test(id))npc.g.position.set(-1.15,0,1.25);else npc.g.position.set(0,0,-.95);scene.add(npc.g);   // 공통 게임: 상대는 책상 앞에
  if(C2){
    npc.g.scale.multiplyScalar(2.05/1.85);me.g.scale.multiplyScalar(2.0/1.85);
    npc.g.position.set(DX,.2,DZ-.72);me.g.position.set(1.55,0,.35)}
  if(C1)c1Stage();
  /* 대화 */
  const bub=document.createElement('div');bub.className='bub';wrap.appendChild(bub);
  const nx=document.createElement('div');nx.className='nx';nx.innerHTML='<span>K · 클릭 · 스페이스로 넘기기</span><button>▶ 시작하기 (K)</button>';wrap.appendChild(nx);
  const hint=nx.querySelector('span'),go=nx.querySelector('button');
  const sk=document.createElement('button');sk.className='skip';sk.textContent='건너뛰기 ⏭';wrap.appendChild(sk);
  const L=D.L||[];let li=-1,lt=0,done=false,raf=0,t0=performance.now(),last=t0;
  const myName='나 ('+(D.me||'나')+')';
  function show(i){li=i;lt=0;bub.classList.remove('on');setTimeout(()=>{if(done||li!==i)return;const l=L[i];bub.innerHTML='<small>'+(l[0]?myName:(N.nm||''))+'</small>'+l[1];bub.classList.add('on')},120);
    if(i>=L.length-1){go.style.display='inline-block';hint.textContent='K로 게임 시작'}}
  function next(){if(done)return;if(li<L.length-1)show(li+1);else finish()}
  function finish(){if(done)return;done=true;cancelAnimationFrame(raf);removeEventListener('keydown',kd,true);removeEventListener('resize',rs);
    wrap.style.transition='opacity .3s';wrap.style.opacity='0';
    setTimeout(()=>{try{renderer.dispose();renderer.forceContextLoss&&renderer.forceContextLoss()}catch(e){}wrap.remove();resolve()},300)}
  const kd=e=>{const k=(e.key||'').toLowerCase();if(k==='k'||k===' '||k==='enter'||k==='ㅏ'){e.preventDefault();e.stopPropagation();next()}};
  addEventListener('keydown',kd,true);
  wrap.addEventListener('pointerdown',e=>{if(e.target===sk)return;if(e.target===go){finish();return}next()});
  sk.onclick=e=>{e.stopPropagation();finish()};
  function rs(){const w=wrap.clientWidth||innerWidth,h=wrap.clientHeight||innerHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1?66:52;cam.updateProjectionMatrix()}
  addEventListener('resize',rs);rs();
  function loop(now){if(done)return;raf=requestAnimationFrame(loop);const dt=Math.min(.1,(now-last)/1000);last=now;const t=(now-t0)/1000;
    lt+=dt;if(li<0&&t>.5)show(0);else if(li>=0&&li<L.length-1&&lt>3.6)next();
    const sp=li>=0&&L[li]?L[li][0]:-1;
    if(C1){
      c1Tick(t,sp,li,lt);
      const k=Math.min(1,t/2.2),e=1-Math.pow(1-k,3);cam.position.set(.2+Math.sin(t*.25)*.08,3.1-e*.15,6.1-e*.7);cam.lookAt(.05,1.68,-.8);
      renderer.render(scene,cam);return}
    if(C2){   // 앉은 상대는 말할 때 손짓, 나는 상대를 바라본다
      const talk=sp===0&&lt<1.6;pose(npc,'sit',t);if(npc.arms&&talk)npc.arms[1].rotation.x=-1.5+Math.sin(t*9)*.18;if(npc.head){npc.head.rotation.y=.22;if(talk)npc.head.rotation.x=Math.sin(t*7)*.05}
      pose(me,sp===1&&lt<1.2?'wave':'idle',t+1.3);me.g.rotation.y=-1.5;npc.g.rotation.y=.12;
      smokes.forEach((m,i)=>{const k=(t*.45+i/5)%1;const din=id==='c2_dinner';m.position.set((din?DX:2.55)+Math.sin(i*2+t)*(din?.12:.22),din?1.15+k*.6:1.42+k*1.3,din?DZ+.06:-2.55);m.scale.setScalar((din?.3:.6)+k*(din?.7:.9));m.material.opacity=(din?.35:.6)*(1-k)});
      const k=Math.min(1,t/2.2),e=1-Math.pow(1-k,3);cam.position.set(.2+Math.sin(t*.25)*.08,2.75-e*.15,5.9-e*.7);cam.lookAt(.12,1.3,-.7);
      renderer.render(scene,cam);return}
    pose(npc,sp===0&&lt<1.2?'wave':'idle',t);pose(me,sp===1&&lt<1.2?'wave':'idle',t+1.3);
    npc.g.rotation.y=Math.sin(t*.7)*.08;me.g.rotation.y=Math.PI+Math.sin(t*.6+1)*.05;
    const k=Math.min(1,t/2.2),e=1-Math.pow(1-k,3);
    cam.position.set(-.35+Math.sin(t*.25)*.12,3.35-e*.25,6.9-e*1.0);cam.lookAt(.1,1.35,-1.2);
    renderer.render(scene,cam)}
  raf=requestAnimationFrame(loop);
  })}
MINIGAMES._talk={title:'대화',play,has:id=>!!T[id]&&!OWN[id]};
})();
