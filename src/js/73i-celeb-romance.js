/* ===== 💞 스타 커플: 유명해진 연예인에게 외모가 뛰어난 다른 스타가 먼저 연락 → 열애 → 열애설 → 커플 광고 → 프러포즈 → 스타 웨딩 → 부부 예능 =====
 * 대상: 가수·래퍼·아이돌·연예인·배우·미스코리아 (루트 3단계 이상) */
for(const [k,sc,po] of [['celeb_date','celeb_date','cheers'],['celeb_wed','celeb_wed','idle']])W3_MAP[k]={scene:sc,pose:po};
const CM_TITLES=['가수','래퍼','아이돌','연예인','배우','미스코리아'];
const CM_M=['서도윤','한지호','이준서','강태오','윤시우','정하준'],CM_F=['윤하린','정서아','한유나','오세희','강나윤','최아린'];
const CM_J=[['배우','🎭'],['가수','🎤'],['아이돌','💖'],['톱모델','📸']];
function cmNew(){const pool=S.male?CM_F:CM_M,j=CM_J[Math.floor(Math.random()*CM_J.length)];S.celeb={n:pool[Math.floor(Math.random()*pool.length)],job:j[0],ico:j[1],stage:'contact',t:0}}
const cmWho=()=>`${S.celeb.ico} ${S.celeb.job} ${S.celeb.n}`;
CH.cm_contact={title:'💌 스타에게서 연락이 왔다',grid:3,text:()=>{if(!S.celeb)cmNew();const c=S.celeb;return `${c.ico} ${c.job} ${c.n}에게서 개인 메시지가 도착했다. "방송에서 무대 정말 잘 봤어요. 실제로 한번 만나 보고 싶어요." 사진 속 ${c.n}은 누가 봐도 눈에 띄는 뛰어난 외모다. 요즘 가장 주목받는 ${c.job}이다. 어떻게 답할까?`},opts:[
 {id:'yes',label:'💌 "좋아요, 만나요"',desc:'설레는 첫 데이트가 시작돼요'},
 {id:'friend',label:'☕ 일단 친구로 알아간다',desc:'천천히 시간을 두고'},
 {id:'no',label:'🙅 정중히 거절한다',desc:'지금은 일에 집중할래요'}]};
APPLY.cm_contact={
 yes:()=>{const c=S.celeb;c.stage='dating';c.t=0;S.partner=true;S.cmCool=0;playD('celeb_date');applyFx({happy:12,social:3});S.hist.push(`${S.year} ${c.ico} ${c.job} ${c.n}와(과) 연애 시작`);return `옥상 테라스의 야경 아래, 촛불이 흔들렸다. ${cmWho()}은(는) 사진보다 훨씬 눈부셨고, 대화는 새벽까지 이어졌다. "우리 이런 거 처음이죠?" 둘 다 웃었다. 💕 (행복 +12, 인맥 +3)`},
 friend:()=>{S.celeb.stage='friend';S.celeb.t=0;applyFx({happy:3});return `${S.celeb.n}와(과) 연락을 주고받는 친구가 됐다. 촬영장에서 마주치면 눈인사를 나누게 됐다. (행복 +3)`},
 no:()=>{const n=S.celeb.n;S.celeb=null;S.cmCool=18;applyFx({mental:1});return `${n}에게 정중히 거절의 답장을 보냈다. 아쉬웠지만 마음이 가벼웠다.`}};
CH.cm_confess={title:'💞 친구에서 연인으로',grid:3,text:()=>`${cmWho()}이(가) 촬영이 끝난 뒤 조용히 다가왔다. "친구로 지내는 동안 생각이 바뀌었어요. 저, 당신 좋아해요." 주변의 스태프들이 모른 척 자리를 비켜 줬다.`,opts:[
 {id:'yes',label:'💕 "나도요"',desc:'연인이 돼요'},
 {id:'no',label:'🙏 마음만 받을게요',desc:'좋은 친구로 남아요'}]};
APPLY.cm_confess={
 yes:()=>{const c=S.celeb;c.stage='dating';c.t=0;S.partner=true;S.cmCool=0;playD('celeb_date');applyFx({happy:14,social:3});S.hist.push(`${S.year} ${c.ico} ${c.job} ${c.n}와(과) 연애 시작`);return `옥상 위, 도시의 불빛 속에서 서로의 손을 잡았다. ${c.n}의 웃음이 별보다 눈부셨다. 💕 (행복 +14, 인맥 +3)`},
 no:()=>{const n=S.celeb.n;S.celeb=null;S.cmCool=18;applyFx({mental:-2});return `${n}의 고백을 정중히 거절했다. ${n}은(는) 웃으며 "알겠어요, 앞으로도 응원할게요"라고 말했다. (멘탈 -2)`}};
CH.cm_scoop={title:'📰 열애설 보도',grid:3,text:()=>`연예 매체가 "${cmWho()}과(와) 열애 중"이라는 기사를 단독 보도했다. 두 사람이 함께 있는 사진이 실시간 검색어 1위에 올랐다. 소속사 전화가 쉴 새 없이 울린다.`,opts:[
 {id:'admit',label:'💌 공식으로 인정한다',desc:'팬들의 축하를 받을 수 있어요'},
 {id:'deny',label:'🙅 친한 사이라고 해명한다',desc:'위험해요 · 사진이 더 나올 수 있어요'},
 {id:'silent',label:'🤐 입장을 내지 않고 활동에 집중한다',desc:'소문이 잦아들길 기다려요'}]};
APPLY.cm_scoop={
 admit:()=>{playD('celeb_date');applyFx({happy:6,social:4,money:300});return `소속사가 "서로 호감을 갖고 만나고 있다"고 공식 입장을 냈다. 팬들의 축하 댓글이 쏟아졌고, 두 사람의 이름이 한동안 검색어를 장식했다. (행복 +6, 인맥 +4, +300만원)`},
 deny:()=>{if(Math.random()<.5){applyFx({happy:2,mental:-2});return '"친한 선후배 사이"라는 해명이 받아들여졌다. 소문은 점차 잦아들었다. (행복 +2, 멘탈 -2)'}applyFx({happy:-4,mental:-6});return '해명 직후 두 사람이 함께 있는 사진이 더 공개됐다. 팬들이 배신감을 표했고 한동안 분위기가 무거웠다. (행복 -4, 멘탈 -6)'},
 silent:()=>{applyFx({mental:-1,happy:1});return '입장을 내지 않고 활동에 집중했다. 몇 주 뒤 새 소식이 열애설을 덮었다. (멘탈 -1, 행복 +1)'}};
CH.cm_couple_ad={title:'📸 커플 광고 제안',grid:3,text:()=>`열애설이 화제가 되자 대형 브랜드에서 "${S.celeb.n}와(과) 함께 커플 광고 모델이 돼 달라"고 제안했다. 계약금이 크고, 사진이 도시 전체에 걸린다.`,opts:[
 {id:'ad',label:'✍️ 조건을 협상해 계약한다',desc:'💰 큰돈 기회 · 스펙이 높을수록 유리'},
 {id:'shoot',label:'📸 화보 촬영 위주로 가볍게 응한다',desc:'안정적인 수입'},
 {id:'no',label:'🙅 사생활이라 정중히 거절한다',desc:'조용한 연애를 지켜요'}]};
APPLY.cm_couple_ad={
 ad:()=>{playD('md_ad');if(Math.random()<.55+(S.spec-50)/300){applyFx({money:4500,happy:8,social:3});return `협상 끝에 유리한 조건으로 계약했다. 두 사람이 나란히 선 광고가 도시 곳곳에 걸렸고 "화보 같은 커플"이라는 말이 돌았다. (+4,500만원, 행복 +8, 인맥 +3)`}applyFx({money:1800,happy:5});return '계약 조건이 까다로웠지만 광고는 무사히 마쳤다. 광고는 화제가 됐다. (+1,800만원, 행복 +5)'},
 shoot:()=>{playD('md_ad');applyFx({money:2200,happy:6,social:2});return '커플 화보 촬영은 편안한 분위기로 끝났다. 서로의 사진을 보며 웃었다. (+2,200만원, 행복 +6, 인맥 +2)'},
 no:()=>{applyFx({mental:2,happy:2});return '둘만의 시간을 지키기로 했다. 서로의 눈을 보며 "지금이 좋다"고 말했다. (멘탈 +2, 행복 +2)'}};
CH.cm_propose={title:'💍 프러포즈',grid:3,text:()=>`${cmWho()}이(가) 촬영이 끝난 늦은 밤, 한강이 내려다보이는 옥상으로 불렀다. 케이크 위에 반지가 놓여 있었다. "평생 함께 무대 뒤에서 기다려 줄게요. 저와 결혼해 줄래요?"`,opts:[
 {id:'yes',label:'💍 "네, 결혼해요"',desc:'스타 웨딩을 준비해요'},
 {id:'wait',label:'🕰️ "조금만 더 시간을 주세요"',desc:'결혼은 아직'}]};
APPLY.cm_propose={
 yes:()=>{applyFx({happy:16,mental:3});S.pending='cm_wedding';return `눈물이 앞을 가렸다. "네, 결혼해요." 반지를 끼우자 ${S.celeb.n}이(가) 환하게 웃었다. 도시의 불빛이 두 사람을 비췄다. 💍 (행복 +16, 멘탈 +3)`},
 wait:()=>{S.celeb.t=6;applyFx({mental:1});return `"일이 한창이라 조금만 더 생각하게 해 주세요." ${S.celeb.n}은(는) 아쉬운 표정이었지만 "기다릴게요"라고 말했다. 반지는 서랍 속에 소중히 들어갔다.`}};
CH.cm_wedding={title:'💒 스타 웨딩',grid:3,text:()=>`${cmWho()}와(과)의 결혼식을 준비한다. 하객 명단에는 연예계 동료와 선후배가 가득하다. 방송사와 브랜드가 협찬과 독점 중계를 제안했다. 어떤 결혼식을 올릴까?`,opts:[
 {id:'grand',label:'💒 세기의 스타 웨딩 (-1,500만원, 협찬 +2,800만원)',desc:'플래시 세례 · 행복 +20 · 인맥 +8',lock:s=>s.money<1500?'1,500만원이 필요해요':null},
 {id:'small',label:'🌿 비공개 스몰웨딩 (-300만원)',desc:'가까운 사람들만 · 행복 +15',lock:s=>s.money<300?'300만원이 필요해요':null},
 {id:'paper',label:'📄 혼인신고만 한다 (-10만원)',desc:'조용하게 · 행복 +9'}]};
function cmWed(k){S.married=true;S.partner=true;S.celeb.stage='married';S.celeb.t=0;S.hist.push(`${S.year} ${S.celeb.ico} ${S.celeb.job} ${S.celeb.n}와(과) 결혼 (${age()}세)`)}
APPLY.cm_wedding={
 grand:()=>{loseMoney(1500);cmWed();playD('celeb_wed');applyFx({happy:20,social:8,mental:3,money:2800});return `버진로드 위 하얀 카펫을 걷자 양옆의 카메라 플래시가 별처럼 터졌다. 하객석에는 얼굴만 봐도 아는 스타들이 가득했다. ${S.celeb.n}이(가) 웃으며 손을 내밀었다. 방송사 협찬으로 비용 이상을 돌려받았다. 💒 (행복 +20, 인맥 +8, 협찬 +2,800만원 -1,500만원)`},
 small:()=>{loseMoney(300);cmWed();playD('celeb_wed');applyFx({happy:15,social:3,mental:3});return `가까운 사람들만 모인 작은 예식이었다. 외부에 알려지지 않은 채 조용히 반지를 나눴다. 두 사람의 손이 떨렸다. (행복 +15, 인맥 +3, -300만원)`},
 paper:()=>{loseMoney(10);cmWed();playD('celeb_wed');applyFx({happy:9,mental:3});return '둘만 구청에 가서 혼인신고를 했다. 직원이 "축하드려요"라며 웃었다. 돌아오는 길에 같이 먹은 떡볶이가 최고였다. (행복 +9, 멘탈 +3)'}};
CH.cm_reality={title:'📺 부부 예능 제안',grid:3,text:()=>`${S.celeb.n}와(과) 함께 "스타 부부의 일상"을 담은 리얼리티 예능 출연 제안이 왔다. 출연료가 크지만 사생활이 공개된다.`,opts:[
 {id:'yes',label:'📺 부부가 함께 출연한다',desc:'💰 큰돈 기회 · 인지도 상승'},
 {id:'no',label:'🙅 정중히 거절한다',desc:'가정을 지켜요'}]};
APPLY.cm_reality={
 yes:()=>{playD('md_var');applyFx({money:4000,happy:4,social:4,mental:-2});return `부부의 일상이 방송되자 "이상적인 부부"라는 반응이 쏟아졌다. 두 사람 모두 광고가 늘었다. (+4,000만원, 행복 +4, 인맥 +4, 멘탈 -2)`},
 no:()=>{applyFx({mental:2,happy:3});return '사생활은 지키기로 했다. 집에서 둘이 먹는 저녁이 가장 행복했다. (멘탈 +2, 행복 +3)'}};
/* 매달 진행 */
hookPost('routeStep','celeb-romance',function(a,L){
  if(S.over||S.dead||S.pending||S.stage!=='job'||!S.job)return;
  const t=S.job.title;if(!CM_TITLES.includes(t))return;
  S.cmCool=Math.max(0,(S.cmCool||0)-1);
  if(S.celeb&&!S.partner&&S.celeb.stage!=='friend'&&S.celeb.stage!=='contact'){S.partner=true;if(S.celeb.stage==='married')S.married=true}   // 이별이 없는 판: 어떤 이유로든 연인 표시가 빠졌으면 되돌려 놓는다
  if(rtOf(t).lv<2)return;
  const c=S.celeb;
  if(!c){
    if(!S.partner&&!S.married&&!(S.cmCool>0)&&age()>=20&&Math.random()<.09){cmNew();S.pending='cm_contact';L('💌 유명한 스타에게서 개인 메시지가 도착했다.','big')}
    return}
  c.t++;
  if(c.stage==='friend'){if(c.t>=3&&Math.random()<.2){S.pending='cm_confess';L(`💞 ${c.n}이(가) 할 말이 있다며 찾아왔다.`,'big')}return}
  if(c.stage==='dating'){
    if(c.t===3){S.pending='cm_scoop';L('📰 열애설 기사가 떴다.','big')}
    else if(c.t===6){S.pending='cm_couple_ad';L('📸 커플 광고 제안이 들어왔다.','big')}
    else if(c.t>=12&&Math.random()<.25){S.pending='cm_propose';L('💍 연인이 특별한 밤을 준비했다.','big')}
    return}
  if(c.stage==='married'){
    if(c.t%24===12&&Math.random()<.6){S.pending='cm_reality';L('📺 부부 예능 섭외가 들어왔다.','big')}
    else if(Math.random()<.04){applyFx({happy:4});L(`💞 ${c.n}와(과) 결혼기념일 저녁을 보냈다. 서로의 손을 오래 잡았다. (행복 +4)`,'')}
  }
});
DEX.push(
 {id:'cm_couple',cat:'특별한 순간',ico:'💞',name:'스타 커플',rar:4,hint:'유명해진 뒤 다른 스타와 연애하기',desc:'뛰어난 외모의 스타와 사랑에 빠졌다.',test:()=>!!(S.celeb&&['dating','married'].includes(S.celeb.stage))},
 {id:'cm_wed',cat:'특별한 순간',ico:'💒',name:'스타 부부',rar:5,hint:'유명한 스타와 결혼하기',desc:'플래시 세례 속에서 스타와 결혼식을 올렸다.',test:()=>!!(S.celeb&&S.celeb.stage==='married')}
);
