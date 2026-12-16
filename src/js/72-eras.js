/* ===== 🕰️ 시대 이벤트: 그 해에만 있었던 일들 =====
 * 2018 평창 동계올림픽(스포츠를 많이 본다) · 2020 코로나19(마스크, 여행 못 감, 비대면 수업, 집에 자주 있음)
 * 2018 마카롱 · 2023 탕후루 · 2024 두바이 초콜릿 · 2025 두쫀쿠 열풍  —  달력은 화면의 연도(dispYear)와 월(monthNo)을 기준으로 한다. */
for(const [k,sc,po] of [['era_news','covid_news','sit'],['era_mac','macaron_shop','idle'],['era_arena','olympic_arena','idle'],['era_olyhome','home','sit'],['era_tang','tanghulu_shop','idle'],['era_dubai','dubaichoco_shop','idle'],['era_ddk','dujjonku_shop','idle']])W3_MAP[k]={scene:sc,pose:po};
const eraY=()=>dispYear();
const covid=()=>eraY()===2020;
/* ---- 코로나19 (2020년 한 해): 여행·모임 금지, 비대면 수업 ---- */
invalidRule('코로나-거리두기',function(a){
  if(S&&covid()&&!['army','prison'].includes(S.stage)){
    if(['travel','concert','abroad'].includes(a))return '코로나19로 거리두기 중이라 갈 수 없어… (2020년)';
    if(['club','hunting','gwating','blind'].includes(a))return '집합금지·거리두기 기간이야…';
  }
});
const eraScene=sc=>{
  if(S&&covid()&&['middle','high','univ'].includes(S.stage)&&['school','campus','dept','library','academy','classroom','entrance'].includes(sc))return 'online';   // 비대면 수업: 집에서 화면으로
  return sc};
const COVID_LINES=['😷 마스크를 쓰고 외출했다. 안경에 김이 서려 한참을 닦았다.','📱 온라인 수업 화면 속 친구들의 얼굴이 네모 칸에 갇혀 있다. 카메라를 켜는 사람은 거의 없다.','🧴 손 소독제와 여분 마스크가 가방 속 필수품이 됐다.','📺 오늘도 뉴스는 확진자 수 이야기뿐이다.','🏠 집에서 보내는 시간이 길어졌다. 창밖을 멍하니 바라보는 날이 늘었다.','🍜 배달 음식과 홈카페가 일상이 됐다.','🧘 거실 한쪽에서 홈트를 따라 해 봤다. 이웃집 눈치도 봤다.','🎮 친구들과 만나는 대신 온라인 게임으로 안부를 묻는다.'];
/* ---- 평창 올림픽(2018년 2월) 열기 ---- */
const OLY_LINES=['🏅 올림픽 중계를 보며 소리를 질렀다. 쇼트트랙 결승은 심장이 터질 것 같았다.','🥌 컬링 경기가 이렇게 재밌을 줄이야! 규칙을 검색하며 응원했다.','⛷️ 스키점프와 스노보드의 아슬아슬한 순간에 숨을 멈췄다.','📺 종일 중계를 틀어 놓고 메달 소식을 기다렸다. 온 나라가 같은 화면을 본다.','🇰🇷 경기가 끝날 때마다 가족과 함께 박수를 쳤다.'];
/* 유행한 기간 안에서만, 달마다 확률로 한 번 나온다 (두바이 초콜릿 2024.5~2025.4 · 두쫀쿠 2025.11~2026.5). 무조건 나오지는 않는다 */
const eraWin=(y1,m1,y2,m2,p)=>{const v=eraY()*12+monthNo();return v>=y1*12+m1&&v<=y2*12+m2&&Math.random()<p};
/* ---- 시대별 이벤트 정의 ---- */
const ERA_EVENTS=[
 {id:'olympic',test:()=>eraY()===2018&&monthNo()===2,title:'🏅 평창 동계올림픽이 열렸다!',text:()=>'2018년 2월, 평창에서 동계올림픽이 열렸다. 온 나라가 쇼트트랙, 컬링, 스켈레톤, 아이스하키 이야기뿐이다. 어떻게 즐길까?',opts:[
  ['🏟️ 경기장에서 직접 관람한다','현장의 함성 · -30만원',()=>{playD('era_arena');applyFx({money:-30,happy:12,social:3});S.eraOly=3;S.hist.push(`${S.year} 🏅 평창 올림픽을 경기장에서 관람했다`);return '얼음판 위로 선수들이 스치는 소리가 가슴을 때렸다. 관중석 전체가 함께 소리쳤다. 오래 잊지 못할 하루였다. (행복 +12, 인맥 +3)'}],
  ['📺 집에서 가족과 응원한다','따뜻한 거실',()=>{playD('era_olyhome');applyFx({happy:7,mental:2});S.eraOly=3;S.hist.push(`${S.year} 🏅 평창 올림픽을 가족과 응원했다`);return '온 가족이 거실에 모여 경기를 봤다. 결승 순간마다 박수와 환호가 터졌다. (행복 +7, 멘탈 +2)'}],
  ['🍗 친구들과 치맥 응원','밤샘 응원전 · -15만원',()=>{playD('era_olyhome');applyFx({money:-15,happy:9,social:5});S.eraOly=3;S.hist.push(`${S.year} 🏅 친구들과 올림픽 응원전을 했다`);return '치킨과 맥주(아직 음료) 옆에서 친구들과 밤새 응원했다. 경기가 끝나자 목이 쉬어 있었다. (행복 +9, 인맥 +5)'}],
  ['🙌 자원봉사자로 참여한다','현장에서 일해요',()=>{playD('era_arena');applyFx({spec:3,social:4,happy:6,health:-1});S.eraOly=3;S.hist.push(`${S.year} 🏅 평창 올림픽 자원봉사에 참여했다`);return '경기장 안내 자원봉사자로 하루를 보냈다. 각국 사람들과 영어로 길을 안내하며 뿌듯함을 느꼈다. (스펙 +3, 인맥 +4, 행복 +6)'}]]},
 {id:'macaron',test:()=>eraY()===2018&&monthNo()>=5,title:'🧁 마카롱 열풍',text:()=>'2018년, 동네마다 알록달록한 마카롱 가게가 생겼다. 진열장에 색색의 마카롱이 줄지어 있고, SNS에는 예쁜 마카롱 사진이 가득하다. 친구들이 "마카롱 먹으러 가자"고 한다.',opts:[
  ['🧁 가게에서 예쁜 걸로 골라 먹는다','뚱카롱 · -6만원',()=>{playD('era_mac');applyFx({money:-6,happy:7,social:3});S.hist.push(`${S.year} 🧁 마카롱을 먹으러 갔다`);return '진열장 앞에서 한참을 고민한 끝에 딸기, 피스타치오, 얼그레이 세 개를 골랐다. 사진부터 찍고 한 입 베어 물자 바삭하고 달콤했다. (행복 +7, 인맥 +3)'}],
  ['🎁 친구에게 선물한다','예쁜 상자 · -8만원',()=>{playD('era_mac');applyFx({money:-8,happy:6,social:5});S.hist.push(`${S.year} 🧁 친구에게 마카롱을 선물했다`);return '리본이 달린 작은 상자에 마카롱을 담아 친구에게 건넸다. 친구가 "너무 예뻐서 못 먹겠다"며 웃었다. (행복 +6, 인맥 +5)'}],
  ['👩‍🍳 집에서 직접 구워 본다','깨진 꼬끄 대소동',()=>{applyFx({money:-4,happy:4,spec:1});S.hist.push(`${S.year} 🧁 집에서 마카롱을 구워 봤다`);return '머랭을 올리고 오븐을 지켜봤지만 꼬끄가 갈라지고 속이 비었다. 그래도 맛은 꽤 괜찮았다. (행복 +4, 스펙 +1)'}]]},
 {id:'covid',test:()=>false,   /* 아래 eraStep 이 2020년 1월에 무조건 띄운다 */ title:'😷 신종 감염병이 퍼지고 있다',text:()=>'2020년. 신종 코로나바이러스 소식이 날마다 뉴스를 채운다. 마스크는 품절이고, 학교는 개학을 미뤘다. 앞으로 한동안 많은 것이 달라질 것 같다. 어떻게 시작할까?',opts:[
  ['😷 마스크를 사려고 줄을 선다','마스크 대란',()=>{applyFx({happy:-2,health:1});S.hist.push(`${S.year} 😷 코로나19로 마스크를 쓰는 시대가 시작됐다`);return '약국 앞에서 한 시간을 서서 마스크 두 장을 샀다. 이름과 번호를 적는 종이가 낯설었다. (행복 -2)'}],
  ['🏠 집에서 보낼 계획을 세운다','홈트·취미',()=>{applyFx({spec:2,mental:2});S.fit=cl((S.fit==null?50:S.fit)+4);S.hist.push(`${S.year} 😷 코로나19로 집에서 보내는 시간이 늘었다`);return '여행과 모임 대신 집에서 할 일을 정했다. 홈트, 독서, 새 취미. 의외로 시간이 알차게 흘렀다. (스펙 +2, 멘탈 +2)'}],
  ['📱 온라인 수업 환경부터 갖춘다','비대면 적응',()=>{applyFx({grade:2,mental:-1});S.hist.push(`${S.year} 😷 비대면 수업이 시작됐다`);return '웹캠과 헤드셋, 조용한 책상을 마련했다. 첫 온라인 수업, 화면 속에서 출석 체크 소리가 울렸다. (학업 +2, 멘탈 -1)'}]]},
 {id:'tanghulu',test:()=>eraY()===2023&&monthNo()>=6,title:'🍓 탕후루 열풍',text:()=>'SNS에 탕후루 먹방 영상이 가득하다. 설탕 코팅이 깨지는 "바삭" 소리가 귀에 맴돈다. 친구들이 "오늘 탕후루 먹으러 가자"고 한다. 가게 앞에는 줄이 길다.',opts:[
  ['🍓 친구들과 줄 서서 먹으러 간다','딸기·샤인머스켓 · -5만원',()=>{playD('era_tang');applyFx({money:-5,happy:7,social:3});S.hist.push(`${S.year} 🍓 탕후루를 먹으러 갔다`);return '한참 줄을 선 끝에 딸기 탕후루 하나를 받았다. 바삭, 소리와 함께 설탕이 깨졌다. 치아에 끈적하게 달라붙는 것까지 추억이었다. (행복 +7, 인맥 +3)'}],
  ['🏠 집에서 직접 만들어 본다','설탕 대소동',()=>{applyFx({money:-3,happy:5,spec:1});S.hist.push(`${S.year} 🍓 집에서 탕후루를 만들어 봤다`);return '설탕물을 졸이다 냄비에 눌어붙고 부엌이 난장판이 됐다. 그래도 한 꼬치는 성공했다. (행복 +5, 스펙 +1)'}],
  ['🙅 치아 건강이 걱정돼서 패스한다','건강 우선',()=>{applyFx({health:1,mental:1});return '"이가 상하면 큰일이야"라며 참았다. 친구들의 후기를 구경하는 것으로 만족했다. (체력 +1, 멘탈 +1)'}]]},
 {id:'dubaichoco',test:()=>eraWin(2024,5,2025,4,.06),title:'🍫 두바이 초콜릿 열풍',text:()=>'두바이 초콜릿이 화제다. 바삭한 카다이프와 피스타치오 크림, 한 입 베어 물면 와삭! 오픈 시간마다 가게 앞에 줄이 선다. 한번 먹어 볼까?',opts:[
  ['🍫 오픈런을 해서라도 먹으러 간다','품절 위험 · -12만원',()=>{if(Math.random()<.65){playD('era_dubai');applyFx({money:-12,happy:9,social:2});S.hist.push(`${S.year} 🍫 두바이 초콜릿을 먹었다`);return '새벽부터 줄을 서서 마지막 한 개를 손에 넣었다. 와삭! 피스타치오 크림이 입안에서 퍼졌다. 가격만큼 값어치가 있었다. (행복 +9, 인맥 +2)'}
     playD('era_dubai');applyFx({money:-3,happy:-1});return '기다림 끝에 "방금 품절됐어요"라는 말을 들었다. 허탈했지만 줄 선 사람들과 서로 웃었다. (행복 -1)'}],
  ['🏪 편의점에 들어오길 기다린다','느긋하게 · -6만원',()=>{applyFx({money:-6,happy:5});S.hist.push(`${S.year} 🍫 편의점 두바이 초콜릿을 먹었다`);return '몇 주 뒤 편의점 신상품으로 나온 초콜릿을 샀다. 줄이 없어서 오히려 마음 편히 먹었다. (행복 +5)'}],
  ['👩‍🍳 집에서 직접 만들어 본다','카다이프 대소동',()=>{applyFx({money:-4,happy:4,spec:1});S.hist.push(`${S.year} 🍫 집에서 두바이 초콜릿을 만들어 봤다`);return '카다이프를 볶고 크림을 만들고 초콜릿으로 감쌌다. 모양은 못났지만 맛은 꽤 그럴듯했다. (행복 +4, 스펙 +1)'}]]},
 {id:'dujjonku',test:()=>eraWin(2025,11,2026,5,.10),title:'🍪 두쫀쿠 열풍',text:()=>'이번에는 "두쫀쿠"(두바이 쫀득 쿠키)다. 겉은 쫀득, 속은 바삭한 카다이프와 피스타치오 크림. SNS 후기가 쏟아지고 가게마다 품절이다. 한번 먹으러 가 볼까?',opts:[
  ['🍪 가게를 돌며 구하러 다닌다','줄 서기 · -10만원',()=>{if(Math.random()<.6){playD('era_ddk');applyFx({money:-10,happy:9,social:2});S.hist.push(`${S.year} 🍪 두쫀쿠를 먹었다`);return '세 번째 가게에서 마지막 두 개를 손에 넣었다. 쫀득하게 씹히다 바삭한 속이 터졌다. 사진을 찍고 나서야 한 입 베어 물었다. (행복 +9, 인맥 +2)'}
     playD('era_ddk');applyFx({money:-2,happy:-1});return '세 곳을 돌았지만 모두 품절이었다. 후기 영상만 보며 아쉬워했다. (행복 -1)'}],
  ['📦 온라인으로 예약 주문한다','기다림 · -9만원',()=>{applyFx({money:-9,happy:5});S.hist.push(`${S.year} 🍪 두쫀쿠를 예약 주문했다`);return '예약 주문 알림을 몇 주 기다린 끝에 택배 상자가 도착했다. 포장을 뜯는 순간이 가장 즐거웠다. (행복 +5)'}],
  ['👩‍🍳 집에서 도전해 본다','쿠키 반죽 대소동',()=>{applyFx({money:-4,happy:4,spec:1});S.hist.push(`${S.year} 🍪 집에서 두쫀쿠를 만들어 봤다`);return '마시멜로와 카다이프, 피스타치오 크림. 손에 달라붙는 반죽과 씨름하며 웃음이 터졌다. 맛은 꽤 그럴듯했다. (행복 +4, 스펙 +1)'}]]}
];
for(const e of ERA_EVENTS){
  CH['era_'+e.id]={title:e.title,text:e.text,opts:e.opts.map((o,i)=>({id:'o'+i,label:o[0],desc:o[1]}))};
  APPLY['era_'+e.id]={};e.opts.forEach((o,i)=>APPLY['era_'+e.id]['o'+i]=o[2]);
}
function eraStep(a,L){
  if(!S||S.over||S.dead)return;
  S.eraDone=S.eraDone||{};
  /* 코로나19 알림은 2020년 1월에 무조건: 이번 달이 지나면 2020년이 되는 때(2019년 12월)에 띄운다. 먼저 잡힌 선택창은 다음 달로 미룬다 */
  const nv=eraY()*12+monthNo()+1;
  if(!S.eraDone.covid&&nv===2020*12+1){
    if(S.pending)(S.chainQs=S.chainQs||[]).push({id:String(S.pending),m:1});
    S.eraDone.covid=1;S.pending='era_covid';playD('era_news');L(`🕰️ ${ERA_EVENTS.find(e=>e.id==='covid').title}`,'big');return}
  if(S.stage==='prison')return;
  /* 한 번만 뜨는 시대 이벤트 */
  if(!S.pending){for(const e of ERA_EVENTS){if(!S.eraDone[e.id]&&e.test()){S.eraDone[e.id]=1;S.pending='era_'+e.id;if(e.id==='covid')playD('era_news');L(`🕰️ ${e.title}`,'big');return}}}
  /* 올림픽 열기: 몇 달 동안 쉬거나 놀 때 경기를 본다 */
  if(S.eraOly>0){S.eraOly--;if(['rest','game','hangout','family','hobby'].includes(a)||Math.random()<.5){L(pick(OLY_LINES),'');applyFx({happy:1})}S.sportFan=1}
  /* 코로나: 집에서의 일상 */
  if(covid()){
    if(Math.random()<.4)L(pick(COVID_LINES),'');
    if(Math.random()<.3)applyFx({social:-1,happy:-1});
    if(!S.covidPos&&Math.random()<.1){S.covidPos=1;applyFx({health:-4,mental:-3});L('😷 확진 판정을 받았다. 일주일간 방 안에서 격리하며 문 앞에 놓인 도시락으로 끼니를 때웠다. 몸보다 마음이 더 갑갑했다. (체력 -4, 멘탈 -3)','big');S.hist.push(`${S.year} 😷 코로나19에 확진돼 격리했다`)}
    if(['rest','game','hobby'].includes(a))applyFx({mental:1})   // 집콕 취미는 마음을 조금 달래 준다
  }
}
function eraText(){
  if(!S)return '';
  if(covid())return '<p>😷 2020 · 코로나19: 마스크, 거리두기, 비대면</p>';
  if(eraY()===2018&&S.season===3)return '<p>🏅 평창 동계올림픽 시즌</p>';
  return '';
}
DEX.push(
 {id:'era18',cat:'특별한 순간',ico:'🏅',name:'평창의 겨울',rar:2,hint:'2018년 평창 올림픽을 즐기기',desc:'온 나라가 같은 경기를 보며 소리쳤던 겨울을 기억한다.',test:()=>(S.hist||[]).some(h=>/평창 올림픽/.test(h))},
 {id:'era20',cat:'특별한 순간',ico:'😷',name:'마스크의 해',rar:2,hint:'2020년 코로나19의 시대를 겪기',desc:'마스크와 거리두기로 모든 일상이 달라졌던 한 해를 지났다.',test:()=>(S.hist||[]).some(h=>/코로나19/.test(h))},
 {id:'era22',cat:'특별한 순간',ico:'🍓',name:'유행을 먹다',rar:1,hint:'마카롱·탕후루·두바이 초콜릿·두쫀쿠 열풍을 맛보기',desc:'그때 그 시절 유행하던 디저트를 한 입 맛봤다.',test:()=>(S.hist||[]).some(h=>/마카롱|탕후루|두바이 초콜릿|두쫀쿠/.test(h))}
);
