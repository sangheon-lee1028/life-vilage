/* ===== AI 해석 ===== */
const KEY=[['dropout',/자퇴|그만\s*두|때려\s*치|학교\s*나/],['confess',/고백/],['marry',/결혼|프러포즈|청혼|혼인/],['startup',/창업|자영업|사업|가게\s*(차|열|내)|장사|사장\s*되/],['family',/아이랑|아이와|아이\s*(돌|봐|놀)|아기|육아|가족\s*(과|이랑|들과|나들이)|애\s*(랑|돌봐)/],['bully',/괴롭|왕따|양아치|일진|삥/],['hit',/때려|때리|폭행|주먹|한\s*대\s*쳐/],['smoke',/담배|흡연/],['drink',/소주|맥주|막걸리|음주|술\s*(마|먹|한)/],['pool',/수영장|워터파크|물놀이|튜브/],['amuse',/놀이공원|놀이동산|놀이기구|롯데월드|에버랜드|자유이용권/],['club',/클럽|나이트|부킹/],['hunting',/헌팅|포차/],['blind',/소개팅/],['gwating',/과팅|미팅/],['steal',/도둑질|훔치|훔쳐|절도|소매치기/],['murder',/살인|죽여|죽이/],['jobprep',/취업|취준|자격증|스펙|면접|인턴|이력서|자소서|회사|일에\s*집중/],
 ['date',/연애|사랑|소개팅|여친|남친|데이트|좋아한다고/],['parttime',/알바|아르바이트|돈\s*벌|일해|일하|벌어|편의점|배달|서빙|과외|상하차|택배/],
 ['study',/공부|학습|책\s*|시험|과제|독서|수능|검정|열심히/],['exercise',/운동|헬스|근력|웨이트|달려|달리|조깅|러닝|구보|축구|풋살|농구|야구|캐치볼|수영|산책|몸/],
 ['travel',/여행|떠나|비행기|바다|캠핑|놀러\s*가|일본|중국|유럽|이집트|미국|러시아|브라질|호주/],['hangout',/친구|술자리|모임|동아리|밥\s*먹|약속|놀아|놀자|놀기|볼링|노래방|코노|인생네컷|보드게임|방탈출|집에\s*초대|집들이/],
 ['game',/게임|롤|pc방|피씨방|유튜브|넷플/],['rest',/쉬|자라|잠|휴식|힐링|누워|낮잠/],['die',/죽어|죽으라|죽자|자살|세상을?\s*떠|생을\s*마감/]];
async function interpret(text){
  if(AI_ON){
    try{
      const r=await fetch('/api/command',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(14000),
        body:JSON.stringify({text,name:S.name,age:age(),stage:label(),likes:S.likes,dislikes:S.dislikes,mental:S.mental})});
      if(r.ok){const j=await r.json();if(j&&j.action&&(ACT[j.action]||j.action==='unknown'))return j}
    }catch(e){}
  }
  const tail=text.includes('말고')?text.split('말고').pop().trim():'';
  for(const src of [tail,text])if(src)for(const[a,re]of KEY)if(re.test(src))return{action:a};
  return{action:'unknown'};
}

