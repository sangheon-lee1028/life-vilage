/* ===== 이미지 연동: 이벤트·직업·엔딩에 imageId 붙이기, 화면 연결, 파일 목록 보기(?assets=1) =====
 * - 이벤트: e.uid (이벤트마다 고유, 코드에서 자동 생성) = e.imageId.  e.sc(장면 이름)도 후보라서 장면 이름으로 만든 이미지 한 장을 여러 이벤트가 같이 써도 된다.
 *   파일: ./assets/events/{uid 또는 장면이름}.webp
 * - 직업: ./assets/jobs/job_{직업키}.webp  (없으면 tier_{회사종류}.webp → 기존 장면)
 * - 엔딩: ./assets/endings/ending_{종류}.webp  (없으면 ending_default.webp → 기존 이모지) */
/* ---------- 이벤트 imageId ---------- */
/* ⚡ 이벤트마다 코드 글자를 해시해 이름을 만드는 일(약 1,300개, 70ms)은 첫 화면을 늦추므로, 화면이 뜬 뒤 한가할 때 한다.
 *    그 전에 이름이 필요하면(이벤트가 뜰 때 · 그림 넣기 화면) evUidAssign() 을 먼저 부른다. 대상은 처음 불러온 이벤트들 그대로(이름이 바뀌지 않게). */
const EVUID_N=EVENTS.length;
function evUidAssign(){
  if(evUidAssign.done)return;evUidAssign.done=true;
  const used=new Set();
  for(const e of EVENTS.slice(0,EVUID_N)){
    let src='';try{src=String(e.t)}catch(x){}
    let id='ev_'+hsh(src).toString(36).slice(0,6),k=2;
    while(used.has(id))id='ev_'+hsh(src+k++).toString(36).slice(0,6);
    used.add(id);e.uid=id;if(!e.imageId)e.imageId=id;
  }
}
try{(window.requestIdleCallback||(f=>setTimeout(f,1500)))(evUidAssign,{timeout:5000})}catch(e){setTimeout(evUidAssign,1500)}
/* ---------- 직업 imageId ---------- */
const JOB_KEY={'화가':'painter','소설가':'novelist','사진작가':'photographer','가수':'singer','래퍼':'rapper','의사':'doctor','약사':'pharmacist','간호사':'nurse','변호사':'lawyer','공무원':'civil_servant','회계사':'accountant','기자':'reporter','교사':'teacher','체육교사':'pe_teacher','아티스트':'artist','개발자':'developer','엔지니어':'engineer','연구원':'researcher','디자이너':'designer','트레이너':'trainer','강사':'lecturer','금융인':'banker','여행 가이드':'tour_guide','항공 승무원':'flight_attendant',
 '지방의원':'councilor','국회의원':'assembly_member','신학생':'seminarian','전도사':'evangelist','목사':'pastor','담임 목사':'senior_pastor','행자':'monk_novice','사미':'samanera','사미니':'samaneri','스님 (비구)':'monk','스님 (비구니)':'nun_monk','교주':'cult_leader'};
/* 재능 직업 이름 → 사진 파일 이름(needed-photos.html 과 맞춘다) */
Object.assign(JOB_KEY,{'변호사':'lawyer','검사':'lawyer','판사':'lawyer','정신과 의사':'psychiatrist','치과의사':'dentist','한의사':'oriental','수의사':'vetdoc','외교관':'diplomat','정보요원':'spy','경찰관':'police','소방관':'firefighter','정치인':'politician','회계·세무사':'taxacc','건축·정비':'archi','축구선수':'soccer','야구선수':'baseball','농구선수':'basketball','수영선수':'swimmer','특수부대':'special','전투기 조종사':'fighter','장교':'officer','부사관':'nco','미스코리아':'miss','아이돌':'idol','배우':'actor','마술사':'magic','곡예사':'acro','피아니스트':'pianist','크리에이터':'creator','프로게이머':'progamer','영화감독':'director','화가·사진작가':'painter','NASA 연구원':'n_nasa','극지 연구원':'polar','해양 탐사원':'ocean','고고학자':'archaeologist','승무원':'cabin','상담원':'counselor','소믈리에':'somm','요리':'cook','바리스타':'barista','미용사':'stylist','농부':'farmer','어린이집 교사':'kinder','스님':'monk'});
const TIER_KEY={'대기업':'large_corp','외국계 기업':'foreign_corp','공기업·공공기관':'public_corp','중견기업':'mid_corp','중소기업':'small_corp','스타트업':'startup','계약직·프리랜서':'freelancer','전문직':'professional','정치':'politics','종교':'religion','수행':'practice'};
/* 데이터에 imageId 필드 붙이기 — 재능별 게임 코드 묶음(97b)을 나중에 불러오면 새 직업 길이 생기므로 그때 다시 부른다(이미 붙은 건 그대로) */
function bindJobImages(){
  for(const m of Object.keys(PATHS))for(const p of PATHS[m]){if(p.title&&!JOB_KEY[p.title])JOB_KEY[p.title]=p.id;p.imageId=p.imageId||'job_'+(JOB_KEY[p.title]||p.id)}
  (window.COMMON_PATHS||[]).forEach(p=>{if(p.title&&!JOB_KEY[p.title])JOB_KEY[p.title]=p.id;p.imageId=p.imageId||'job_'+(JOB_KEY[p.title]||p.id)});
  for(const c of COMP)c.imageId=c.imageId||'tier_'+(TIER_KEY[c.n]||c.n);
}
bindJobImages();
const jobImageIds=j=>{const a=[];if(j&&j.title&&JOB_KEY[j.title])a.push({kind:'jobs',id:'job_'+JOB_KEY[j.title]});if(j&&j.tier&&TIER_KEY[j.tier])a.push({kind:'jobs',id:'tier_'+TIER_KEY[j.tier]});return a};
/* ---------- 엔딩 imageId ---------- */
function endingImageIds(kind){
  const ids=[];
  if(kind==='order'||kind==='self'||kind==='crisis'){ids.push('ending_'+kind,'ending_death')}
  else if(S.stage==='biz'&&S.biz){const k=kindOf(S.biz);if(S.biz.group)ids.push('ending_chaebol');ids.push('ending_biz_'+k,'ending_biz')}
  else if(S.job&&S.stage==='job'){const j=S.job;if(JOB_KEY[j.title])ids.push('ending_job_'+JOB_KEY[j.title],{kind:'jobs',id:'job_'+JOB_KEY[j.title]});   /* 직업 엔딩 전용 사진이 없으면 결과 화면용 직업 사진을 그대로 쓴다 */if(TIER_KEY[j.tier])ids.push('ending_tier_'+TIER_KEY[j.tier]);ids.push('ending_job')}
  else if(S.stage==='prep'&&S.prep)ids.push(S.prep.kind==='artist'?'ending_prep_artist':'ending_prep','ending_prep');
  else if(S.stage==='prison')ids.push('ending_prison');
  else if(S.stage==='trainee')ids.push('ending_trainee');
  else if(S.stage==='grad')ids.push('ending_grad');
  else if(S.stage==='univ')ids.push('ending_univ');
  else if(S.stage==='army')ids.push('ending_army');
  else if(S.money>=800)ids.push('ending_savings');
  else if(S.stage==='hunt')ids.push('ending_hunt');
  else ids.push('ending_lost');
  if(kind!=='order'&&kind!=='self'&&kind!=='crisis'){if(S.dep>0||S.mental<=20)ids.unshift('ending_depressed');else if(S.medal)ids.unshift('ending_medal');else if(S.stk&&S.stk.val>=300&&S.stk.val>=S.stk.cost*1.4)ids.unshift('ending_investor');else if(S.married&&(S.kidsList||[]).length)ids.unshift('ending_family');else if(S.pro&&S.pro.kind)ids.unshift('ending_athlete');else if(S.pet&&S.pet.bond>=60)ids.unshift('ending_pet');else if(S.partner)ids.splice(Math.max(0,ids.length-0),0,'ending_couple');if(!ids.includes('ending_medal')&&S.medal)ids.push('ending_medal');if(S.car)ids.push('ending_driver');if(S.money>=3000)ids.push('ending_rich')}
  ids.push('ending_default');return ids;
}
/* ---------- 화면 연결: 지금 장면에 맞는 이미지 후보를 골라 SceneImg 에 맡긴다 ---------- */
function actionImageIds(sc){
  const a=[];
  if(sc==='travel'&&S.dest)a.push(`travel_${S.dest}`);
  if(sc==='exercise'&&S.sport)a.push(`exercise_${S.sport}`);
  if(sc==='startup'&&typeof bizKindNow==='function'&&bizKindNow())a.push(`startup_${bizKindNow()}`);
  a.push(sc);return a.map(id=>({kind:'events',id}));
}
function updateSceneImage(sc){
  if(!S||!SceneImg.layers.length)return;
  const now=performance.now(),playing=V.act&&now<V.until;
  let list;
  if(V.img&&V.img.act===V.act&&V.img.start===V.start&&now<V.until)list=V.img.ids.concat(actionImageIds(sc));
  else if(!playing&&S.stage==='job'&&S.job)list=jobImageIds(S.job).concat(actionImageIds(sc));
  else list=actionImageIds(sc);
  SceneImg.show(list);
}
SceneImg.init();
/* ---------- 파일 목록 보기: 주소 끝에 ?assets=1 ---------- */
/* Gemini 에게 보낼 설명: 장면 이름만 있고 캡션이 없는 것, 엔딩 종류 */
const SCENE_DESC={
  amuse:'놀이공원. 롤러코스터와 대관람차, 회전목마. 맑은 낮, 신나고 즐거운 분위기. 주인공이 친구 두세 명과 함께 풍선을 들고 웃으며 놀이기구 앞에 서 있음.',
  blind:'소개팅. 조용한 카페 창가 자리에서 어색하지만 설레는 표정으로 마주 앉은 두 청년. 커피잔 두 개.',
  bully:'학교 복도. 한쪽에 혼자 어깨를 움츠리고 선 학생과 그 앞에 길게 드리운 몇 개의 그림자. 폭력 장면은 없이 무겁고 불편한 분위기.',
  club:'밤의 클럽. 어두운 조명과 네온 불빛, 음악에 몸을 맡긴 20대 성인들의 실루엣. 화려하고 시끄러운 분위기.',
  confess:'고백. 노을 지는 공원(또는 학교 옥상)에서 한 사람이 꽃을 내밀고 다른 사람이 부끄러워하는 장면. 설레고 떨리는 분위기.',
  date:'데이트. 가로수 길이나 공원에서 손을 잡고 걷는 연인. 따뜻한 오후 햇살.',
  dept:'대학 학과 생활. 학과 실습실/강의실에서 동기들과 과제를 하는 대학생들.',
  drink:'밤의 술집. 테이블 위의 술병과 안주, 얼굴이 붉어진 20대 성인 친구들. 시끌벅적하고 아늑한 분위기.',
  dropout:'자퇴. 학교 정문을 뒤로하고 가방을 메고 혼자 걸어 나가는 주인공의 뒷모습. 쓸쓸하지만 후련한 분위기, 오후의 긴 그림자.',
  exercise:'운동. 헬스장이나 운동장에서 땀 흘리며 운동하는 주인공. 활기찬 분위기.',
  family:'아이와 노는 시간. 거실이나 공원에서 주인공이 어린 아이와 함께 웃으며 노는 따뜻한 가족 장면.',
  game:'밤에 방에서 게임하기. 어두운 방, 모니터 불빛을 받으며 헤드셋을 쓰고 몰입한 주인공. 책상 위 컵라면과 음료수.',
  gwating:'과팅. 대학가 식당에서 남녀 대학생들이 둘러앉아 어색하게 웃으며 인사하는 장면.',
  hangout:'친구와 놀기. 분식집·PC방·놀이터 등에서 친구들과 웃고 떠드는 즐거운 모습.',
  hit:'다툼의 여파. 직접 때리는 장면은 그리지 말고, 어두운 골목에서 마주 선 두 사람의 긴장된 실루엣과 흩어진 소지품으로만 표현. 무겁고 불안한 분위기.',
  hunting:'헌팅포차. 네온 간판 불빛이 번지는 밤거리의 포장마차식 술집, 삼삼오오 모인 20대 성인들.',
  jobprep:'스펙 쌓기. 노트북과 자격증 책, 영어 단어장이 쌓인 책상에서 집중해 공부하는 취준생.',
  marry:'결혼. 하얀 웨딩드레스와 턱시도를 입은 신랑 신부, 꽃과 하객들이 있는 따뜻하고 행복한 결혼식장.',
  parttime:'아르바이트. 편의점이나 카페 유니폼을 입고 카운터에서 일하는 주인공.',
  pool:'수영장. 햇살 좋은 실내외 수영장에서 튜브와 물놀이를 즐기는 사람들, 물에 반짝이는 빛.',
  rest:'휴식. 방이나 거실에서 이불을 덮고 쉬는 주인공, 창밖의 따뜻한 오후 빛. 편안하고 조용한 분위기.',
  smoke:'흡연. 건물 뒤 골목이나 옥상에서 혼자 서 있는 주인공의 실루엣, 희미한 연기. 쓸쓸한 분위기(연기와 분위기로만 표현).',
  study:'공부. 밤 스탠드 불빛 아래 책상에서 문제집과 필기에 집중하는 주인공.',
  travel:'여행. 배낭을 멘 주인공이 낯선 도시의 골목이나 명소 앞을 걷는 설레는 장면.'
};
const ENDING_DESC={
  default:'26살이 된 주인공이 해 질 녘 언덕 위에서 지난 13년을 돌아보는 뒷모습. 아래로는 도시 풍경, 하늘에는 노을. 따뜻하고 여운이 남는 분위기.',
  order:'주인공이 신의 속삭임에 따라 걸어온 길을 되돌아보는 장면. 하늘에서 한 줄기 빛이 내려오는 고요하고 신비로운 분위기.',
  self:'혼자 남겨진 방. 어두운 창가와 꺼진 불, 책상 위의 작은 소품들. 직접 묘사 없이 고요하고 애도하는 분위기.',
  crisis:'지친 주인공이 어두운 방에서 웅크려 앉아 있고, 창밖으로 희미하게 새벽빛이 스며드는 장면. 힘들지만 아주 작은 희망이 보이는 분위기.',
  death:'촛불 하나가 켜진 어두운 방, 빈 의자와 놓인 소품들. 직접 묘사 없이 고요하고 애도하는 분위기.',
  job:'자리를 잡은 주인공이 일터 앞에서 만족스럽게 미소 짓는 장면. 해 질 녘의 따뜻한 빛.',
  biz:'자기 가게 문을 닫고 간판 불을 끄며 뿌듯하게 하루를 마무리하는 사장 주인공. 저녁 거리의 따뜻한 불빛.',
  prep:'시험 준비생 주인공이 늦은 밤 독서실이나 책상에서 두꺼운 수험서를 펴 놓고 합격을 향해 아직 도전 중인 모습. 지쳤지만 눈빛은 단단한 분위기.',
  prep_artist:'무명 아티스트 주인공이 작은 연습실이나 길거리 무대에서 악기나 마이크를 들고 무대를 꿈꾸며 아직 달리는 모습. 따뜻한 조명, 희망과 외로움이 섞인 분위기.',
  prison:'교도소에 수감된 채 26살을 맞은 주인공. 창살 사이로 비치는 저녁 햇빛과 고개 숙인 실루엣. 직접적인 폭력 없이 쓸쓸한 분위기, 출소를 기다리는 모습.',
  trainee:'작은 가게에서 앞치마를 두르고 사장님께 기술과 비법을 배우는 수련생 주인공. 주방이나 작업대 앞에서 선배의 손놀림을 열심히 따라 하는 따뜻하고 성실한 분위기. 아이돌 연습실이 아님.',
  grad:'대학원생 주인공이 늦은 밤 연구실에서 논문과 실험 도구, 모니터 불빛 아래 집중해 있는 모습. 연구실의 불빛이 따뜻하게 켜진 분위기.',
  univ:'늦게 시작한 대학 생활. 주인공이 한적한 캠퍼스에서 책을 안고 천천히 걸어가는 모습. 차분하고 느긋한 희망의 분위기.',
  army:'군 복무 중인 주인공이 가을 저녁 부대 연병장이나 막사 앞에서 군복 차림으로 먼 하늘을 바라보는 모습. 길고 고요한 분위기.',
  savings:'알바로 모은 종잣돈으로 작은 가게를 열 준비를 하는 주인공. 빈 가게 앞에서 열쇠와 통장을 들고 설레며 서 있는 모습. 희망찬 아침 분위기.',
  hunt:'아직 취업 준비 중인 주인공이 밤 책상에서 이력서를 한 줄씩 고쳐 쓰는 모습. 노트북과 커피, 쌓인 서류. 지치지만 포기하지 않는 분위기.',
  lost:'방황 중인 주인공이 갈림길이 여러 갈래로 나뉜 거리나 언덕에 서서 어디로 갈지 고민하는 모습. 쓸쓸하지만 길이 아직 많다는 희망이 느껴지는 분위기.'
};
function assetManifest(){
  evUidAssign();
  const rows=[],seen=new Set();
  const add=(kind,id,desc,fb)=>{const k=kind+'/'+id;if(seen.has(k))return;seen.add(k);rows.push({kind,id,desc:desc||'',fallback:fb||''})};
  const sample=e=>{try{return String(e.t(S)).replace(/\s*\([^)]*\)\s*$/,'').split(S.name).join('주인공').slice(0,70)}catch(x){return SCENE_DESC[e.sc]||SNAME[e.sc]||'(장면: '+(e.sc||'일상')+')'}};
  for(const e of EVENTS)add('events',e.uid,sample(e),e.sc||'');
  Object.keys(SC).sort().forEach(n=>add('events',n,(SCENE_DESC[n]||SNAME[n]||'')+' (장면 이름 — 여러 이벤트가 공유)','기존 캔버스 그림'));
  Object.keys(DEST).forEach(k=>add('events','travel_'+k,'여행 · '+DEST[k].n,'travel'));
  Object.keys(SPORTS).forEach(k=>add('events','exercise_'+k,'운동 · '+SPORTS[k].n,'exercise'));
  Object.keys(SHOPS).forEach(k=>add('events','startup_'+k,'가게 · '+SHOPS[k].n,'startup'));
  Object.keys(JOB_KEY).forEach(t=>add('jobs','job_'+JOB_KEY[t],'직업 · '+t,'office'));
  Object.keys(TIER_KEY).forEach(t=>add('jobs','tier_'+TIER_KEY[t],'회사 종류 · '+t,'office'));
  ['order','self','crisis','death','default','job','biz','prep','prep_artist','prison','trainee','grad','univ','army','savings','hunt','lost'].forEach(k=>add('endings','ending_'+k,'엔딩 · '+k+' — '+(ENDING_DESC[k]||''),'이모지'));
  Object.keys(SHOPS).forEach(k=>add('endings','ending_biz_'+k,'엔딩 · 가게 '+SHOPS[k].n,'ending_biz'));
  Object.keys(TIER_KEY).forEach(t=>add('endings','ending_tier_'+TIER_KEY[t],'엔딩 · 회사 종류 '+t,'ending_job'));
  return rows;
}
window.assetManifest=assetManifest;
window.assetReport=()=>{const miss=[...ASSET_STATE.entries()].filter(([,v])=>v==='fail').map(([u])=>u);console.log(`확인한 이미지 ${ASSET_STATE.size}개 중 없는 파일 ${miss.length}개`);console.table(miss.map(u=>({없는파일:u})));return miss};
