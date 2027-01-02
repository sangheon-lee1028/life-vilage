/* ===== 신혼여행: 결혼하면 해외 8곳 중 어디로 갈지 고르는 장면 (가지 않을 수도 있다) =====
 * 결혼한 뒤 첫 달에 선택창이 뜬다. 고른 나라의 여행 장면에서 배우자와 함께 걷는다. 비용은 둘이 가는 만큼 더 든다. */
const HM_PLACES=[
 ['jp','🇯🇵 일본','벚꽃 골목과 온천',['교토의 벚꽃 길을 손잡고 걷다가 따뜻한 온천 료칸에서 오래 이야기를 나눴다.','도쿄 야경 속 시부야 횡단보도를 둘이 건너며 낯선 도시가 우리 것 같았다.']],
 ['cn','🇨🇳 중국','자금성과 상하이 야경',['자금성의 붉은 담장 아래서 사진을 찍고, 상하이 강변의 야경을 오래 바라봤다.','만리장성에 둘이 올라 "우리 오래 가자"고 약속했다.']],
 ['eu','🇪🇺 유럽','파리·런던·로마',['파리 센 강변에서 노을을 보다 로마 골목에서 젤라또를 나눠 먹으며 길을 잃었다.','런던 빅벤 앞에서 사진을 찍고, 로마 트레비 분수에 동전을 함께 던졌다.']],
 ['eg','🇪🇬 이집트','피라미드와 낙타',['피라미드 앞에서 둘이 낙타를 타고, 나일강 위로 쏟아지는 별을 올려다봤다.','사막의 해 질 녘, 스핑크스 곁에서 서로의 손을 꼭 잡았다.']],
 ['us','🇺🇸 미국','뉴욕과 자유의 여신상',['타임스퀘어의 불빛 아래서 춤추듯 걷고, 자유의 여신상 가는 페리에서 사진을 찍었다.','센트럴파크 벤치에서 핫도그를 나눠 먹으며 신혼집 이야기를 했다.']],
 ['ru','🇷🇺 러시아','붉은광장과 설원',['붉은광장의 눈 속에서 서로 목도리를 둘러 주고, 시베리아 열차 창밖의 설원을 함께 봤다.','모닥불 앞에서 따뜻한 차를 나눠 마시며 겨울밤을 보냈다.']],
 ['br','🇧🇷 브라질','리우 해변과 삼바',['코파카바나 해변에서 파도 소리를 들으며, 삼바 리듬에 밤새 어깨를 맞췄다.','예수상이 내려다보는 언덕에서 둘의 이름을 새긴 사진을 남겼다.']],
 ['au','🇦🇺 호주','시드니와 아웃백',['오페라하우스 앞 항구에서 노을을 보고, 아웃백에서 캥거루를 보며 아이처럼 웃었다.','울룰루의 붉은 석양 앞에서 "우리 평생 같이 가자"고 속삭였다.']]
];
const hmCost=d=>Math.round(DEST[d].cost*3);   // 둘이 가는 신혼여행: 보통 여행의 3배(국내 240만 ~ 미국 1050만)
CH.hm_pick={title:'✈️ 신혼여행',grid:3,
 text:()=>'결혼식을 무사히 마쳤다. 둘이 떠나는 첫 여행, 어디로 갈까? (둘이 가는 만큼 비용이 더 들고, 가지 않아도 괜찮아요)',
 opts:()=>[...HM_PLACES.map(p=>({id:p[0],label:p[1],desc:`${p[2]} · ${hmCost(p[0])}만`})),{id:'skip',label:'🏠 가지 않는다',desc:'신혼집에서 시작해요'}]};
APPLY.hm_pick={};
for(const p of HM_PLACES)APPLY.hm_pick[p[0]]=()=>{
  const d=p[0],c=hmCost(d);let note='';
  if(S.money>=c)S.money-=c;else{const short=c-S.money;S.money=0;S.debt=(S.debt||0)+short;note=` (여비가 모자라 ${short}만원을 빌렸다)`}
  S.dest=d;S.destCost=c;S.trips=(S.trips||0)+1;S.visited=S.visited||{};S.visited[d]=1;(S.flags=S.flags||{}).honey=1;S.hmDone=d;
  applyFx({happy:14,social:2,mental:3});S.hist.push(`${S.year} 신혼여행 ${p[1].replace(/^\S+\s/,'')}`);
  const story=pick(p[3]),ryo=story.includes('료칸');   // 료칸 이야기면 료칸 방
  try{if(ryo&&!W3_MAP.hm_ryokan)W3_MAP.hm_ryokan={scene:'ryokan_room',pose:'idle'};playD(ryo?'hm_ryokan':'travel')}catch(e){}
  return `${story}${note} (행복 +14, 멘탈 +3)`};
APPLY.hm_pick.skip=()=>{(S.flags=S.flags||{}).honey=1;S.hmDone='skip';applyFx({mental:1});S.hist.push(`${S.year} 신혼여행은 가지 않음`);return '신혼여행은 다음으로 미루기로 했다. 신혼집에서 둘이 라면을 끓여 먹으며 새 시작을 했다.'};
function honeymoonStep(a,L){
  if(!S.married||S.hmAsked||S.pending||S.over||S.dead)return;
  if(['prison','army'].includes(S.stage))return;
  S.hmAsked=1;S.pending='hm_pick';L('💒 결혼식을 마치고 신혼여행을 계획할 때가 됐다.','big');
}
DEX.push({id:'x:hmtrip',cat:'특별',ico:'🏝️',name:'신혼여행을 떠나다',rar:2,hint:'결혼한 뒤 둘이 해외로 떠나기',desc:'결혼 후 둘만의 첫 여행으로 해외를 다녀왔다.',test:()=>!!S.hmDone&&S.hmDone!=='skip'});
