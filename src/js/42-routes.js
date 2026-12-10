const JOB_EV_START=EVENTS.length;   // 직업 전용 이벤트는 일반 이벤트보다 자주 나오게 가중치를 키운다 (45번 파일 끝)
/* ===== 예술가 루트(화가·소설가·사진작가·가수·래퍼) · 재벌(그룹 총수) 루트 ===== */
const ARTIST={
 painter:{t:'화가',ico:'🎨',pay:420,p:()=>.05+S.spec/420+S.mental/800,msg:'🎨 작은 갤러리에서 첫 개인전이 열렸다. 벽에 걸린 내 그림 앞에서 한 관람객이 오래 서 있었다. 화가로 데뷔했다!'},
 novelist:{t:'소설가',ico:'✍️',pay:380,p:()=>.05+S.grade/380+S.spec/700,msg:'✍️ 투고한 원고가 출판사의 눈에 들어 첫 소설이 출간됐다. 서점 진열대에 내 이름이 놓였다. 소설가로 데뷔했다!'},
 photog:{t:'사진작가',ico:'📷',pay:450,p:()=>.05+S.spec/450+S.social/700,msg:'📷 공모전 입상과 함께 첫 전시 제안을 받았다. 벽에 걸린 내 사진 앞에서 사람들이 발을 멈췄다. 사진작가로 데뷔했다!'},
 singer:{t:'가수',ico:'🎤',pay:600,p:()=>.04+S.spec/480+S.social/500,msg:'🎤 오디션에 합격해 첫 음원을 발표했다. 라디오에서 내 목소리가 흘러나왔다. 가수로 데뷔했다!'},
 rapper:{t:'래퍼',ico:'🎧',pay:560,p:()=>.04+S.spec/460+S.social/520,msg:'🎧 랩 배틀 우승을 계기로 첫 믹스테이프를 냈다. 마이크를 잡자 관객이 가사를 따라 외쳤다. 래퍼로 데뷔했다!'}};
function artistTick(pr,L,n){
  applyFx({money:30,mental:-1});
  const A=ARTIST[pr.sub||'singer']||ARTIST.singer;
  const p=A.p()+(['가수','디자이너'].includes(S.dream)?.04:0);
  if(Math.random()<p){S.job={tier:'전문직',title:A.t,pay:A.pay,kind:'artist',sub:pr.sub};S.stage='job';S.stageT=0;S.prep=null;S.hist.push(`${S.year} ${A.t}로 데뷔`);L(`${A.msg} (행복 +20)`,'big');applyFx({happy:20,mental:8})}
}
const isArt=(s,t)=>s.stage==='job'&&s.job&&s.job.title===t;
EVENTS.push(
 ES('exhibition',2.4,s=>isArt(s,'화가'),s=>'작은 갤러리에서 개인전이 열렸다. 낯선 사람이 그림 앞에서 한참을 서 있다가 "이 그림, 팔 수 있나요?"라고 물었다. (돈 +120, 행복 +6)',{money:120,happy:6}),
 ES('work_atelier',2,s=>isArt(s,'화가'),s=>'밤새 한 장의 그림에 매달렸다. 새벽 창가로 빛이 번질 때 비로소 붓을 내려놓았다. 이 한 장이 나를 증명해 줄 것 같다. (멘탈 +3, 스펙 +2)',{mental:3,spec:2}),
 ES('exhibition',.8,s=>isArt(s,'화가')&&s.spec>=40,s=>'🎨 한 컬렉터가 내 작품 연작을 통째로 사 갔다. 통장에 찍힌 숫자에 손이 떨렸다. (돈 +2500, 행복 +15)',{money:2500,happy:15}),
 ES('work_writer',2.4,s=>isArt(s,'소설가'),s=>'원고지 위에서 인물이 갑자기 살아 움직이기 시작했다. 결말을 몇 번이나 고쳐 쓰며 날이 밝았다. (멘탈 +2, 스펙 +3)',{mental:2,spec:3}),
 ES('booksign',2,s=>isArt(s,'소설가'),s=>'서점에서 열린 사인회에 독자들이 줄을 섰다. "작가님 책 덕분에 버텼어요"라는 말에 눈가가 뜨거워졌다. (인맥 +4, 행복 +7, 돈 +100)',{social:4,happy:7,money:100}),
 ES('booksign',.8,s=>isArt(s,'소설가')&&s.grade>=40,s=>'📚 소설이 입소문을 타 베스트셀러에 올랐다. 영상화 제안까지 날아왔다. (돈 +2200, 행복 +14)',{money:2200,happy:14}),
 ES('photoshoot',2.4,s=>isArt(s,'사진작가'),s=>'새벽 안개 속에서 셔터를 눌렀다. 모니터에서 확인한 한 컷이 내가 찾던 장면이었다. (멘탈 +3, 스펙 +2)',{mental:3,spec:2}),
 ES('exhibition',2,s=>isArt(s,'사진작가'),s=>'작가 개인 사진전이 열렸다. 낯선 사람이 내 사진 앞에서 눈물을 훔쳤다. (인맥 +4, 행복 +7, 돈 +100)',{social:4,happy:7,money:100}),
 ES('photoshoot',.8,s=>isArt(s,'사진작가')&&s.spec>=40,s=>'📷 유명 브랜드 광고 촬영 의뢰가 들어왔다. 한 번의 촬영으로 반년 치 수입이 들어왔다. (돈 +2000, 행복 +12)',{money:2000,happy:12}),
 ES('work_record',2.4,s=>isArt(s,'가수'),s=>'녹음실 부스 안에서 같은 후렴을 스무 번 불렀다. 마지막 테이크에서 엔지니어가 엄지를 들었다. (멘탈 +2, 스펙 +3)',{mental:2,spec:3}),
 ES('concert',2,s=>isArt(s,'가수'),s=>'첫 단독 콘서트에서 관객들이 내 노래를 따라 불렀다. 마지막 곡에서는 목소리가 떨려 나오지 않았다. (인맥 +4, 행복 +8, 돈 +120)',{social:4,happy:8,money:120}),
 ES('concert',.8,s=>isArt(s,'가수')&&s.social>=40,s=>'🎤 신곡이 음원 차트 1위에 올랐다. 길거리에서 내 노래가 들려왔다. (돈 +2400, 행복 +16)',{money:2400,happy:16}),
 ES('work_rap',2.4,s=>isArt(s,'래퍼'),s=>'비트 위에 가사를 눌러 담았다. 쓰고 지우다 보니 어느새 새벽, 한 줄이 가슴에 꽂혔다. (멘탈 +2, 스펙 +3)',{mental:2,spec:3}),
 ES('rapbattle',2,s=>isArt(s,'래퍼'),s=>'래퍼들이 둘러선 사이퍼에서 즉흥 랩을 이어 갔다. 마지막 라임에 관객이 환호했다. (인맥 +4, 행복 +8, 돈 +100)',{social:4,happy:8,money:100}),
 ES('rapbattle',.8,s=>isArt(s,'래퍼')&&s.social>=40,s=>'🎧 싱글이 스트리밍 차트를 휩쓸었다. 페스티벌 무대 섭외가 이어졌다. (돈 +2300, 행복 +16)',{money:2300,happy:16}));
/* ---- 🏙️ 재벌 루트: 3호점 이상에서 그룹 설립 → 계열사 · 인수합병 · 회장실 ---- */
const isGrp=s=>s.stage==='biz'&&s.biz&&s.biz.group;
EVENTS.push(
 ES('chairman',3,isGrp,s=>'새벽 임원 회의가 길어졌다. 계열사 세 곳의 실적 보고를 한꺼번에 받으며 이제는 사업이 아니라 그룹을 운영하고 있다는 걸 실감했다. (스펙 +2, 멘탈 -2, 돈 +900)',{spec:2,mental:-2,money:900}),
 ES('chairman',2,isGrp,s=>'🏙️ 경쟁사를 인수하는 계약서에 서명했다. 펜을 내려놓자 사옥 창밖의 야경이 달라 보였다. (돈 +2500, 행복 +8)',{money:2500,happy:8}),
 ES('chairman',1.6,isGrp,s=>'기자들 앞에서 기자회견을 열었다. 쏟아지는 플래시 속에서 한 마디 한 마디가 기사가 되는 자리가 이렇게 무겁다. (멘탈 -4, 인맥 +4)',{mental:-4,social:4}),
 ES('chairman',1.2,isGrp,s=>'시장 상황이 급변해 한 계열사가 큰 손실을 냈다. 밤새 대책 회의를 하며 회장실의 불을 끄지 못했다. (돈 -1200, 멘탈 -5)',{money:-1200,mental:-5}));
