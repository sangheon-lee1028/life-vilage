/* 🎬 새 직업 루트(N20) 이벤트에 장면을 자동으로 붙인다.
 * 직업마다 어울리는 방 4~6개를 돌려 가며 쓰고, 이벤트 글 속 단어를 보고 소품·분위기·팻말을 고른다. */
const EVAUTO_BASES={
 '정치인':['electionnight','press_conf','lobby','meeting_room','work_gov','banquet_hall'],
 '금융인':['trading_floor','bank_branch','work_fin','trading_floor','meeting_room'],
 '회계·세무사':['audit_site','tax_office','audit_site','work_fin'],
 '경영 컨설턴트':['meeting_room','work_corp','seminar_hall','lounge','demo_day'],
 '엔지니어':['factory_line','proto_lab','work_lab','factory_line','proto_lab'],
 '건축·정비':['work_carpentry','work_garage','work_interior','field_camp'],
 '승무원':['aircraft_cabin','aircraft_galley','airport','aircraft_cabin','briefing_room'],
 '아나운서':['tv_control','press_room','tv_studio','work_news'],
 '디자이너':['work_studio','work_interior','storyboard_room','demo_day'],
 '프로게이머':['esports','practice_room','locker_room','press_room','concert_hall'],
 '화가·사진작가':['work_atelier','work_photo','location_street','aurora_field'],
 '상담원':['counsel_school','calm_room','school_high','teacher_office','rooftop'],
 '요리':['work_kitchen','work_bakery','chef_tv','chef_contest','restaurant'],
 '미용·뷰티':['work_salon','beauty_salon','hair_show','dressing_room'],
 '농부':['farm_field','greenhouse','orchard','farm_tractor'],
 '어린이집 교사':['nursery','daycare','nursery','daycare'],
 '부사관':['training_ground','barracks','armyfield','training_ground','briefing_room'],
 '축구선수':['stadium_soccer','sport_soccer','locker_room','press_conf','physio_room','sport_gym'],
 '야구선수':['stadium_baseball','sport_baseball','locker_room','press_conf','physio_room','sport_gym'],
 '농구선수':['arena_basketball','sport_basketball','locker_room','press_conf','physio_room','sport_gym'],
 '수영선수':['pool_meet','sport_swim','locker_room','press_conf','physio_room','sport_gym'],
 '특수부대':['sf_range','sf_jump','sf_survive','sf_brief','sf_infiltrate','sf_battle']
};
const EVAUTO_KITS=[
 [/마감|밤샘|서류|계약|보고서|기록|원고|논문|예산|계획/,'docs'],
 [/관객|팬|독자|손님|무대|행사|전시|시사회|사인회|관중|모임/,'crowd'],
 [/방송|촬영|카메라|인터뷰|화보|기자|사진/,'camera+flash'],
 [/돈|연봉|투자|가격|이적|임대료|수익|계약금/,'money'],
 [/우승|표창|수상|대상|합격|입상|챔피언|시상/,'trophy+confetti'],
 [/사고|부상|비상|화상|위기|응급|폭우|침수|폭락|급락/,'alarm'],
 [/후배|신입|교육|지도|문하생|훈련생|학생/,'team+books'],
 [/폭우|비 오는|장마/,'rain'],
 [/혹한|영하|눈/,'snow'],
 [/악플|논란|비난|분쟁|항의/,'phone'],
 [/컴퓨터|서버|코드|시스템|해킹|장비/,'server'],
 [/사랑|이별|편지|눈물|위로/,'heart']
];
/* ⚡ 재능별 게임 코드 묶음(97b)을 나중에 불러오면 N20_LIST 에 직업이 더해지므로, 그때 다시 불러 새 직업 것만 만든다 */
const EVAUTO_DONE=new Set();
function evAutoMore(){
  const strip=s=>s.replace(/^[^\w가-힣"']+/,'').trim();
  for(const d of N20_LIST){
    if(EVAUTO_DONE.has(d))continue;EVAUTO_DONE.add(d);
    const pool=EVAUTO_BASES[d.t];if(!pool)continue;
    const items=[];
    d.st.forEach(q=>items.push([q[1],q[2]]));
    items.push([d.fin[0],d.fin[1]]);
    d.ev.forEach(e=>items.push([e[0],e[1]]));
    items.forEach(([title,setup],i)=>{
      if(EVD.some(x=>x[0]===d.t&&x[1]===title))return;
      const txt=title+' '+setup;
      const ks=[];
      for(const [re,k] of EVAUTO_KITS){if(re.test(txt))for(const x of k.split('+'))if(!ks.includes(x))ks.push(x);if(ks.length>=3)break}
      const mood=/번아웃|슬럼프|외로운|눈물|소진|악플|밤샘|새벽|한밤|침묵/.test(txt)?'dim':(/새벽|야간|밤/.test(txt)&&/침투|해상|비상/.test(txt)?'night':'');
      const sign=strip(title).slice(0,10);
      EVS(d.t,title,`${pool[i%pool.length]}|${mood}|${ks.slice(0,3).join('+')}|${sign}`);
    });
    /* 같은 직업 이름으로 먼저 있던 이벤트도 장면이 없으면 붙인다 */
    const have=new Set(items.map(x=>x[0]));
    [...new Set((JSTORY[d.t]||[]).map(q=>q.id))].forEach((id,j)=>{
      const c=CH[id];if(!c||have.has(c.title))return;
      if(EVD.some(x=>x[0]===d.t&&x[1]===c.title))return;
      const txt=c.title+' '+c.text({});const ks=[];
      for(const [re,k] of EVAUTO_KITS){if(re.test(txt))for(const x of k.split('+'))if(!ks.includes(x))ks.push(x);if(ks.length>=3)break}
      EVS(d.t,c.title,`${pool[j%pool.length]}||${ks.slice(0,3).join('+')}|${strip(c.title).slice(0,10)}`);
    });
  }
}
evAutoMore();
/* 금융인: 시세 이벤트는 증권사 트레이딩 룸으로 */
EVO('금융인','폭락의 날','trading_floor|dim|alarm+screen+crowd|시장 폭락');
EVO('금융인','📈 시장 폭락','trading_floor|dim|alarm+screen+crowd|시장 폭락');
EVO('금융인','차트가 갑자기','trading_floor||screen+crowd+star|차트 폭주');
EVO('금융인','코인 열풍','trading_floor||screen+phone+star|코인 열풍');
/* 회계·세무사: 감사 이벤트는 감사 현장, 세무서 이벤트는 세무서 창구로 / 금융인: 상담·거래 이벤트는 은행 영업점으로 */
EVO('회계·세무사','첫 감사','audit_site||docs+star|첫 감사');
EVO('회계·세무사','결산철 야근','audit_site|dim|docs+lamp+clock|결산 야근');
EVO('회계·세무사','의심스러운 거래','audit_site|dim|docs+alarm|의심스러운 거래');
EVO('회계·세무사','회계 부정','audit_site|dim|docs+alarm+phone|부정 제보');
EVO('회계·세무사','세무조사','tax_office||docs+crowd+alarm|세무조사');
EVO('회계·세무사','상속세 상담','tax_office||docs+chat|상속세 상담');
EVO('회계·세무사','감정평가','tax_office||docs+chat|감정평가');
EVO('금융인','첫 상담','bank_branch||chat+docs+star|첫 상담');
EVO('금융인','보이스피싱','bank_branch|dim|phone+alarm+chat|보이스피싱');
EVO('금융인','대형 거래','bank_branch||money+boss+docs|대형 거래');

/* 장교: 지휘 관련 이벤트의 절반은 대대 지휘소(command_post)에서 */
EVD.filter(r=>r[0]==='장교').forEach((r,i)=>{if(i%2===0){const p=String(r[2]).split('|');p[0]='command_post';r[2]=p.join('|')}});
