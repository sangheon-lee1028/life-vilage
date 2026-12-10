/* ===== 스터디 모임 · 직업 박람회 · MBTI 열풍(20세부터) · 절친 ===== */
const MBTI_LIST=['ENFP','INTJ','ISFJ','ESTP','INFP','ENTJ','ISTP','ESFJ','INFJ','ENTP','ISFP','ESTJ'];
EVENTS.push(
 ES('studygroup',2.4,s=>(uni(s)||hunt(s)||inPrep(s)||s.stage==='high')&&ag(s)>=17,s=>'매주 토요일 스터디 모임에 나갔다. 큰 테이블에 둘러앉아 서로 설명해 주고, 모르는 건 화이트보드에 풀었다. 혼자였다면 포기했을 분량이 이상하게 끝났다. (학업 +3, 인맥 +3, 멘탈 +2)',{grade:3,social:3,mental:2}),
 ES('studygroup',1.4,s=>(uni(s)||hunt(s))&&ag(s)>=20,s=>'스터디 모임이 끝나고 다 같이 모여 앉아 다음 학기 계획을 세웠다. 누군가 "우리 끝까지 가 보자"고 말했다. (스펙 +3, 인맥 +2)',{spec:3,social:2}),
 ES('jobfair',2.2,s=>civ(s)&&ag(s)>=20&&ag(s)<=26&&!isJob(s),s=>'학교 근처 컨벤션센터에서 직업 박람회가 열렸다. 이력서를 한 뭉치 들고 부스를 돌며 현직자에게 질문했다. 생각지도 못한 업계의 이야기를 듣고 방향이 조금 구체적으로 보이기 시작했다. (스펙 +4, 인맥 +2)',{spec:4,social:2,mental:1}),
 ES('jobfair',1.2,s=>hunt(s)||(isJob(s)&&ag(s)>=23),s=>'직업 박람회에서 현직자 상담 줄에 서서 한참 기다렸다. 명함 한 장과 "다음에 채용 공고 나면 지원해 봐요"라는 말을 받았다. (스펙 +3, 인맥 +3)',{spec:3,social:3}),
 ES('mbti',3,s=>civ(s)&&ag(s)>=20&&ag(s)<=26&&!hd(s,'mbtiFad'),s=>{const t=MBTI_LIST[Math.floor(Math.random()*MBTI_LIST.length)];s.mbti=s.mbti||t;return `올해 들어 갑자기 모두가 MBTI 이야기를 한다. 카페에서도 술자리에서도 "너 MBTI 뭐야?"가 첫 인사가 됐다. 검사를 해 보니 나는 ${s.mbti}. 친구들은 "역시 그럴 줄 알았어"라며 웃었다. (인맥 +3, 행복 +3)`},{social:3,happy:3},s=>{s.flags=s.flags||{};s.flags.mbtiFad=1;s.hist.push(`${s.year} MBTI 열풍이 불었고 나는 ${s.mbti||''} 였다`)}),
 ES('mbti',2,s=>civ(s)&&ag(s)>=20&&hd(s,'mbtiFad'),s=>`친구들끼리 서로의 MBTI를 맞히는 게임이 한창이다. "너는 ${s.mbti||'ENFP'}인데 왜 이렇게 집에 있는 걸 좋아해?"라는 말에 다 같이 웃음이 터졌다. (인맥 +2, 행복 +3)`,{social:2,happy:3}),
 ES('mbti',1.6,s=>civ(s)&&ag(s)>=20&&hd(s,'mbtiFad')&&s.partner,s=>`연인과 MBTI 궁합 이야기를 하다 의외로 진지한 대화가 됐다. "우린 달라서 오히려 좋은 거래." 서로의 다른 점을 처음으로 천천히 말해 본 밤이었다. (행복 +4, 멘탈 +2)`,{happy:4,mental:2}),
 ES('mbti',1.2,s=>hunt(s)&&hd(s,'mbtiFad'),s=>'면접 대기실에서 옆 사람이 "저 사실 MBTI 때문에 떨려요"라고 속삭였다. 덕분에 긴장이 한결 풀렸다. (멘탈 +3)',{mental:3}),
 ES('bffhang',2.6,s=>civ(s)&&ag(s)>=14&&ag(s)<=24&&!s.bff&&s.social>=35,s=>'어느새 나에게도 절친이 생겼다. 말하지 않아도 표정만 보면 아는 사람. 힘든 날 먼저 연락해 주는 그 친구 덕분에 학교도, 하루도 조금 덜 외로워졌다. (인맥 +4, 행복 +6, 멘탈 +3)',{social:4,happy:6,mental:3},s=>{s.bff=true;s.hist.push(`${s.year} 평생 가고 싶은 절친이 생겼다`)}),
 ES('bffhang',3,s=>civ(s)&&s.bff&&ag(s)>=14,s=>'오늘도 절친과 옥상 벤치에 앉아 과자를 까먹었다. 아무 말이나 해도 되는 사이라 시간이 금방 갔다. (행복 +4, 멘탈 +3)',{happy:4,mental:3}),
 ES('bffhang',2,s=>civ(s)&&s.bff&&ag(s)>=18,s=>'절친이 갑자기 "야, 나와"라며 연락했다. 별일 없이 만나 밤늦도록 걷고 떠들었다. 이런 사람이 하나만 있어도 인생은 해 볼 만하다는 생각이 들었다. (행복 +4, 인맥 +2)',{happy:4,social:2})
);
