/* ===== 🏟️ 체육 특기자 스카우트·장학금 · 📸 청소년 모델(길거리 캐스팅·화보·패션쇼) =====
 * 어린 시절(중·고등학생)에도 몸 관리(운동 점수)와 외모 등급이 높으면 기회가 온다. 모든 장면은 학교·보호자·소속사 동의가 갖춰진 건전한 활동으로 그린다. */
for(const [k,sc,po] of [['ath_scout','scout_gym','idle'],['ath_hall','scholarship_hall','wave'],['tm_street','model_street','idle'],['tm_studio','model_studio','idle'],['tm_runway','teen_runway','idle']])W3_MAP[k]={scene:sc,pose:po};
const teenNow=()=>S.stage&&(S.stage==='middle'||S.stage==='high')&&age()>=14&&age()<=18;
/* ============ 🏟️ 체육 특기자 스카우트 ============ */
CH.ath_scout={title:'🏟️ 전국 소년체전 지역 예선',grid:3,text:()=>'꾸준히 몸을 만든 보람이 있었다. 오늘은 전국 소년체전 지역 예선 날, 체육관 관람석 한쪽에 정장 차림의 스카우터들이 클립보드를 들고 앉아 있다. 코치님이 낮은 목소리로 말했다. "오늘 잘하면 이름이 불릴지도 몰라." 호루라기가 울린다.',opts:[
 {id:'power',label:'🔥 한계까지 몰아붙여 전력으로 달린다',desc:'💪 체력 · 몸 상태가 좋을수록 유리'},
 {id:'tactic',label:'🧠 코치와 짠 전술대로 침착하게 운영한다',desc:'📚 스펙 · 전략'},
 {id:'calm',label:'🧘 긴장을 누르고 평소 실력을 그대로 보여 준다',desc:'🧘 멘탈 · 평정심'}]};
function athRoll(stat){const p=Math.max(.2,Math.min(.88,.5+(S.fit-60)/200+(S[stat]-50)/220));return Math.random()<p}
for(const [id,stat] of [['power','health'],['tactic','spec'],['calm','mental']]){
  (APPLY.ath_scout=APPLY.ath_scout||{})[id]=()=>{
    playD('ath_scout');
    if(athRoll(stat)){S.pending='ath_offer';applyFx({happy:6,social:2});return '결승선을 통과하자 전광판에 이름이 맨 위에 떴다. 관람석의 스카우터들이 동시에 클립보드에 무언가를 적었다. 경기가 끝나자 정장 차림의 한 사람이 다가왔다. "잠깐 이야기 좀 할 수 있을까요?" (행복 +6, 인맥 +2)'}
    S.athCool=12;applyFx({mental:-2,health:-1});return '아깝게 한 걸음이 모자랐다. 스카우터들은 조용히 자리를 떴다. 코치님이 어깨를 두드리며 말했다. "다음에 다시 기회가 있어." (멘탈 -2, 체력 -1)'}}
CH.ath_offer={title:'🎓 체육 특기자 장학 제안',grid:3,text:()=>`${age()>=17?'대학':'고등학교'} 체육 특기자 담당 감독이 부모님과 함께 찾아왔다. "학비를 전액 지원하고, 입학 장학금 300만원과 매달 훈련 수당 15만원을 드리겠습니다. 단, 훈련 일정이 빡빡해 공부 시간이 줄어들 수 있어요." 부모님이 옆에서 조용히 지켜본다.`,opts:[
 {id:'yes',label:'🎓 제안을 받아들인다',desc:'장학금 300만원 · 매달 훈련 수당 · 공부 시간은 줄어요'},
 {id:'ask',label:'👨‍👩‍👧 부모님과 더 의논해 보겠다고 말한다',desc:'몇 달 뒤 다시 연락이 와요'},
 {id:'no',label:'📚 정중히 거절하고 공부에 집중한다',desc:'학업 +3 · 몸 관리는 계속'}]};
APPLY.ath_offer={
 yes:()=>{playD('ath_hall');S.athSch={y:S.year,m:0};applyFx({money:300,happy:14,social:4,health:3});S.hist.push(`${S.year} 🏟️ 체육 특기자 장학생으로 선발됐다`);return '강당 무대에서 장학금 수여식이 열렸다. 교장 선생님이 악수를 하고 큰 장학금 패널을 건넸다. 객석에서 박수가 터졌고 카메라 플래시가 별처럼 반짝였다. 부모님이 눈시울을 붉히며 손을 흔들었다. 🎓 (행복 +14, 인맥 +4, 체력 +3, +300만원)'},
 ask:()=>{S.athCool=4;applyFx({mental:1});return '"조금만 생각해 볼게요." 감독은 웃으며 명함을 남겼다. 부모님과 저녁 식탁에서 오래 이야기를 나눴다. (몇 달 뒤 다시 연락이 올 수 있다)'},
 no:()=>{S.athCool=24;applyFx({grade:3,mental:2});return '정중히 거절하고 공부에 집중하기로 했다. 감독이 "나중에라도 마음이 바뀌면 연락해요"라며 악수를 청했다. (학업 +3, 멘탈 +2)'}};
CH.ath_univ={title:'🎓 대학 체육 특기자 입학 제안',grid:3,text:()=>'고등학교 졸업을 앞두고, 훈련을 지켜본 대학 감독이 입학 제안서를 들고 왔다. "등록금 전액 면제에 입학금 500만원, 기숙사와 훈련 시설까지 지원합니다. 졸업 후에는 실업팀 입단도 연결해 드릴게요."',opts:[
 {id:'yes',label:'🎓 입학 제안을 받아들인다',desc:'입학 장학금 500만원 · 졸업 후 실업팀 연결'},
 {id:'no',label:'📚 일반 입시를 준비하겠다고 말한다',desc:'학업 +3'}]};
APPLY.ath_univ={
 yes:()=>{playD('ath_hall');applyFx({money:500,happy:12,social:3,health:2});S.athSch.univ=true;S.hist.push(`${S.year} 🎓 대학 체육 특기자 입학이 확정됐다`);return '입학 장학금 수여식에서 대학 감독이 악수를 청했다. "4년 뒤에는 국가대표 후보로 만나자." 가슴이 벅찼다. 🎓 (행복 +12, 인맥 +3, 체력 +2, +500만원)'},
 no:()=>{applyFx({grade:3,mental:2});return '일반 입시를 준비하기로 했다. 감독은 "몸 관리는 계속하세요, 기회는 또 올 거예요"라고 말했다. (학업 +3, 멘탈 +2)'}};
/* ============ 📸 청소년 모델 ============ */
CH.tm_scout={title:'🏙️ 길거리 캐스팅',grid:3,text:()=>`방과 후, 친구들과 쇼핑 거리를 걷는데 단정한 정장 차림의 사람이 조심스럽게 다가와 명함을 건넸다. "청소년 모델 에이전시 ○○ 입니다. 외모와 체형이 정말 눈에 띄어서요. 모델 일에 관심 있으세요? 활동은 학교생활과 병행하고, 보호자 동의와 동행이 필수예요." 쇼윈도 속 화보 속 얼굴들이 새삼스럽게 눈에 들어온다.`,opts:[
 {id:'call',label:'📞 호기심에 연락처를 받는다',desc:'🤝 인맥 · 오디션을 볼 수 있어요'},
 {id:'parent',label:'👨‍👩‍👧 부모님께 말씀드리고 함께 상담받는다',desc:'가장 안전해요 · 조건도 좋아요'},
 {id:'no',label:'🙅 정중히 거절한다',desc:'지금은 공부와 친구가 먼저예요'}]};
function tmStart(good){S.model={lv:0,n:0};S.mdlCool=0;S.hist.push(`${S.year} 📸 길거리 캐스팅을 계기로 청소년 모델이 됐다`);playD('tm_studio')}
APPLY.tm_scout={
 call:()=>{if(Math.random()<.55+(S.look&&S.look.grade==='S'?.15:0)+(S.fit>=80?.08:0)){tmStart();applyFx({money:80,happy:10,social:3});return '며칠 뒤 에이전시 사무실에서 짧은 오디션을 봤다. 카메라 앞에서 자연스럽게 웃자 실장님이 "합격!"이라고 말했다. 부모님과 계약서를 꼼꼼히 읽고 도장을 찍었다. 📸 첫 촬영비가 곧 입금됐다. (행복 +10, 인맥 +3, +80만원)'}S.tmCool=10;applyFx({mental:-2});return '오디션에서 긴장해 카메라 앞에서 굳어 버렸다. "아직은 경험이 더 필요해 보여요. 나중에 다시 오세요." 아쉬웠지만 값진 경험이었다. (멘탈 -2)'},
 parent:()=>{tmStart();applyFx({money:120,happy:12,social:3,mental:2});return '부모님과 함께 에이전시를 찾아가 계약 조건을 하나하나 확인했다. 촬영 시간, 학업 병행, 수익 배분까지 분명하게 적힌 계약서에 도장을 찍었다. 첫 촬영 날, 부모님이 스튜디오 한쪽에서 응원해 줬다. 📸 (행복 +12, 인맥 +3, 멘탈 +2, +120만원)'},
 no:()=>{S.tmCool=14;applyFx({mental:1});return '정중히 거절하고 명함만 받았다. 친구들이 "야, 방금 캐스팅 아니야?" 하며 웃었다. 괜히 얼굴이 붉어졌다. (멘탈 +1)'}};
/* 모델 활동 4단계: 쇼핑몰 → 브랜드 화보 → 패션위크 런웨이 → 잡지 표지·광고 */
const TMJ=[
 {t:'🛍️ 쇼핑몰 모델 촬영',scene:'tm_studio',money:90,setup:'온라인 쇼핑몰의 봄 신상 촬영 날. 스튜디오에 의상 랙과 소프트박스가 가득하다. 보호자(부모님)가 한쪽 의자에서 지켜보고 있다. 포토그래퍼가 "첫 컷, 자연스럽게!"라고 외친다.',opts:[
  ['😊 밝은 미소와 자연스러운 포즈로 분위기를 만든다','social','촬영 내내 스태프들이 웃었다. 포토그래퍼가 "컷마다 살아 있다"고 칭찬했다. 쇼핑몰 매출이 눈에 띄게 올랐다.','긴장해서 포즈가 굳어 재촬영이 길어졌다.'],
  ['📚 의상 콘셉트를 이해해 표정을 바꿔 가며 찍는다','spec','콘셉트에 맞춘 표정이 척척 나왔다. 담당자가 "다음 촬영도 부탁드려요"라고 했다.','콘셉트를 헷갈려 몇 컷이 쓰이지 못했다.'],
  ['💪 긴 촬영에도 지치지 않고 끝까지 집중한다','health','열 시간 촬영을 컨디션 흐트러짐 없이 마쳤다. 스태프들이 박수를 쳤다.','후반에 체력이 떨어져 표정이 굳었다.']]},
 {t:'📸 브랜드 청소년 화보',scene:'tm_studio',money:220,setup:'청소년 캐주얼 브랜드의 화보 제안이 들어왔다. 헤어, 메이크업, 스타일리스트가 모두 붙은 전문 촬영이다. 포토그래퍼가 말했다. "오늘 컷으로 시즌 광고가 결정돼요."',opts:[
  ['🎭 콘셉트에 완전히 몰입해 다양한 표정을 만든다','spec','한 컷 한 컷이 다른 얼굴이었다. 브랜드 담당자가 "시즌 대표 모델로 가자"고 했다.','몰입이 지나쳐 브랜드 이미지와 조금 어긋났다.'],
  ['🤝 스태프들과 소통하며 현장 분위기를 이끈다','social','현장이 한 팀처럼 움직였다. 촬영이 일찍 끝났고 후속 계약이 이어졌다.','수다가 길어져 일정이 밀렸다.'],
  ['💪 몸 라인을 살린 포즈로 의상을 돋보이게 한다','health','운동으로 단련한 라인이 옷맵시를 살렸다. 화보가 큰 호평을 받았다.','포즈가 어색해 의상이 묻혔다.']]},
 {t:'👗 청소년 패션위크 런웨이',scene:'tm_runway',money:380,setup:'청소년 패션위크 무대에 오를 기회가 왔다. 긴 런웨이 양옆에 객석이 가득 차 있고, 사진기자들의 카메라가 일제히 이쪽을 향한다. 백스테이지에서 연출가가 "이번 시즌 마지막 룩이에요"라며 등을 밀었다.',opts:[
  ['🚶 자신 있는 워킹으로 당당하게 걷는다','health','런웨이 끝에서 턴을 하자 객석에서 환호가 터졌다. 사진기자들이 일제히 셔터를 눌렀다.','긴장해 발이 꼬여 한 걸음이 흔들렸다.'],
  ['😊 미소와 눈빛으로 관객과 교감한다','social','눈을 맞춘 관객들이 미소로 답했다. 쇼 후기에서 가장 기억에 남는 모델로 꼽혔다.','웃음이 어색해 표정이 굳어 보였다.'],
  ['📚 연출가의 지시를 정확히 기억해 완벽히 소화한다','spec','동선, 타이밍, 포즈까지 한 치의 어긋남이 없었다. 연출가가 엄지를 들었다.','동선 한 곳을 놓쳐 잠깐 멈칫했다.']]},
 {t:'📰 패션 잡지 표지·광고',scene:'tm_studio',money:650,setup:'유명 패션 잡지에서 표지 모델 제안이 왔다. 광고 계약까지 이어질 수 있는 큰 기회다. 촬영장에는 잡지 편집장과 브랜드 임원들이 모였다. 보호자와 매니저가 계약서를 확인하고 있다.',opts:[
  ['🎭 표지의 콘셉트를 해석해 가장 강렬한 컷을 만든다','spec','편집장이 모니터를 보며 말했다. "이 컷이 표지예요." 잡지는 발매 첫 주에 매진됐다.','콘셉트와 어긋나 몇 번 재촬영했다.'],
  ['🤝 브랜드 임원들과 친근하게 소통한다','social','임원들이 호감을 보여 광고 전속 계약 이야기가 나왔다.','분위기에 휩쓸려 촬영이 늦어졌다.'],
  ['💪 컨디션을 철저히 관리해 최상의 모습으로 임한다','health','피부와 몸 상태가 완벽했다. 포토그래퍼가 "역대 최고의 컨디션"이라 했다.','긴 일정에 컨디션이 조금 흔들렸다.']]}
];
TMJ.forEach((T,lv)=>{
  CH['tm_job_'+lv]={title:T.t,grid:3,text:()=>T.setup,opts:T.opts.map((o,i)=>({id:'o'+i,label:o[0],desc:SI(o[1])+`${['표정·분위기','전문성','체력·몸 상태'][i]} · ${lv===0?'💰 촬영비':'💰 큰돈 기회'}`}))};
  APPLY['tm_job_'+lv]={};
  T.opts.forEach((o,i)=>{APPLY['tm_job_'+lv]['o'+i]=()=>{
    playD(T.scene);
    const p=Math.max(.3,Math.min(.92,.55+(S.look&&S.look.grade==='S'?.12:0)+(S.fit>=80?.08:S.fit>=60?.04:0)+(S[o[1]]-50)/260));
    const win=Math.random()<p,m=Math.round(T.money*(1+i*.1)*(win?1:.35));
    S.model.n++;S.mdlCool=2;
    if(S.model.n>=4&&S.model.lv<3&&win){S.model.lv++;S.model.n=0;S.hist.push(`${S.year} 📸 청소년 모델 활동 단계가 올라갔다 (${TMJ[S.model.lv].t})`)}
    if(win){applyFx({money:m,happy:8,social:3,[o[1]]:2});if(S.model.n%2===0)applyFx({grade:-1});return `${o[2]} (+${m}만원, 행복 +8, 인맥 +3${S.model.n===0?' · 활동 단계 상승!':''})`}
    applyFx({money:m,mental:-3,happy:-1});return `${o[3]} 그래도 촬영비는 받았다. (+${m}만원, 멘탈 -3)`}})
});
/* 매달: 스카우트·모델 제안 */
const _looksStepTeen=hookIn('looksStep');
_looksStepTeen.wrap=function(a,L){
  _looksStepTeen(a,L);
  if(!S||S.over||S.dead||S.pending||!S.look)return;
  S.athCool=Math.max(0,(S.athCool||0)-1);S.tmCool=Math.max(0,(S.tmCool||0)-1);S.mdlCool=Math.max(0,(S.mdlCool||0)-1);
  /* 장학생 매달 훈련 수당 */
  if(S.athSch&&teenNow()){S.athSch.m++;applyFx({money:15});S.fit=Math.min(100,(S.fit||50)+2);if(S.athSch.m%4===0)applyFx({grade:-1})}
  if(S.athSch&&!S.athSch.univ&&age()===18&&S.stage==='high'&&S.season===3&&Math.random()<.5){S.pending='ath_univ';L('🎓 대학 체육 특기자 담당 감독이 찾아왔다.','big');return}
  /* 의논해 보겠다고 했던 제안이 몇 달 뒤 다시 온다 */
  if(S.athAsk&&!S.athSch&&!(S.athCool>0)){S.athAsk=false;S.pending='ath_offer';L('📞 감독에게서 다시 연락이 왔다.','big');return}
  /* 체육 특기자 스카우트: 운동 점수 60 이상 + 체력 */
  if(!S.athSch&&!S.athAsk&&teenNow()&&!(S.athCool>0)&&(S.fit||50)>=60&&S.health>=60&&Math.random()<.07){S.pending='ath_scout';L('🏟️ 전국 소년체전 지역 예선에 나가게 됐다.','big');return}
  /* 청소년 모델 캐스팅: 외모 A·S등급, 비만 아님 */
  if(!S.model&&teenNow()&&!(S.tmCool>0)&&['A','S'].includes(S.look.grade)&&S.look.tier!=='fat'&&S.look.tier!=='obese'&&Math.random()<.08){S.pending='tm_scout';L('🏙️ 쇼핑 거리에서 누군가 명함을 내밀었다.','big');return}
  /* 모델 활동 */
  if(S.model&&!S.mdlCool&&age()<=24&&!['army','prison'].includes(S.stage)&&Math.random()<.12){S.pending='tm_job_'+S.model.lv;L(`📸 ${TMJ[S.model.lv].t} 일정이 잡혔다.`,'big')}
};
/* '조금 더 생각해 볼게요'를 고르면 몇 달 뒤 다시 온다 */
{const _a=APPLY.ath_offer.ask;APPLY.ath_offer.ask=()=>{S.athAsk=true;return _a()}}
DEX.push(
 {id:'ath_sch',cat:'특별한 순간',ico:'🏟️',name:'체육 특기생',rar:3,hint:'몸 관리와 체력을 높여 전국 소년체전에서 스카우트되기',desc:'스카우터들 앞에서 이름이 불렸다.',test:()=>!!S.athSch},
 {id:'ath_univ',cat:'특별한 순간',ico:'🎓',name:'대학 체육 특기자',rar:4,hint:'고등학교 졸업 전 대학 체육 특기자 제안 받아들이기',desc:'등록금 전액 면제로 대학에 입학했다.',test:()=>!!(S.athSch&&S.athSch.univ)},
 {id:'tm_street',cat:'특별한 순간',ico:'🏙️',name:'길거리 캐스팅',rar:3,hint:'외모 A등급 이상으로 청소년 모델 제안 받기',desc:'쇼핑 거리에서 명함을 받았다.',test:()=>!!S.model},
 {id:'tm_runway',cat:'특별한 순간',ico:'👗',name:'패션위크 런웨이',rar:4,hint:'청소년 모델 활동을 3단계까지 올리기',desc:'런웨이 끝에서 사진기자들의 플래시가 터졌다.',test:()=>!!(S.model&&S.model.lv>=2)},
 {id:'tm_cover',cat:'특별한 순간',ico:'📰',name:'잡지 표지 모델',rar:5,hint:'청소년 모델 활동을 끝까지 올리기',desc:'패션 잡지 표지를 장식했다.',test:()=>!!(S.model&&S.model.lv>=3)}
);
