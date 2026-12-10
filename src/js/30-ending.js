/* ===== 엔딩 ===== */
function finish(){
  S.over=true;save();
  const n=S.name,h=S.happy;
  let title,sub;
  if(S.stage==='biz'&&S.biz){
    const bk=kindOf(S.biz),bs=SHOPS[bk]||SHOPS.cafe,be=BIZEND[bk]||BIZEND.cafe;
    title=S.biz.group?`🏙️ ${S.biz.type} 그룹 총수 — 수많은 계열사를 거느린 재계의 큰손`:`${bs.ico} ${S.biz.type}${(S.biz.branches||1)>1?' '+S.biz.branches+'호점':''}${S.biz.mode==='franchise'?' (프랜차이즈)':''} 사장님 — ${S.money>=3000?be[0]:S.money>=1000?be[1]:be[2]}`;
  }else if(S.job&&S.stage==='job'){
    const j=S.job,tl=j.title;
    const PICON={'의사':'🩺','약사':'💊','간호사':'💉','변호사':'⚖️','공무원':'🏛️','회계사':'📊','기자':'📰','교사':'📚','체육교사':'🏅','아티스트':'🎤','개발자':'💻','엔지니어':'⚙️','연구원':'🔬','디자이너':'🎨','트레이너':'💪','강사':'🧑‍🏫','금융인':'💼','여행 가이드':'🧳','항공 승무원':'✈️'};
    const PLINE={'의사':'흰 가운을 입고 환자 앞에 섰다','약사':'동네 사람들의 건강을 지킨다','간호사':'3교대도 사명감으로 버틴다','변호사':'법정에서 약자의 편에 선다','공무원':'안정된 삶의 시작','회계사':'숫자로 회사를 지킨다','기자':'펜으로 세상을 기록한다','교사':'아이들 앞에 선 선생님','체육교사':'운동장이 곧 일터','아티스트':'드디어 무대 위에 섰다','개발자':'세상을 움직이는 코드를 쓴다','엔지니어':'만든 물건이 세상에 나간다','연구원':'연구실의 불빛이 미래를 밝힌다','디자이너':'아이디어를 형태로 만든다','트레이너':'건강한 몸을 만들어준다','강사':'지식을 나누는 사람','여행 가이드':'세계 곳곳을 안내하는 사람','항공 승무원':'하늘 위가 일터가 되었다'};
    Object.assign(PICON,EXTRA_PICON);Object.assign(PLINE,EXTRA_PLINE);Object.assign(PICON,{'화가':'🎨','소설가':'✍️','사진작가':'📷','가수':'🎤','래퍼':'🎧'});Object.assign(PLINE,{'화가':'붓끝에서 새로운 세상이 태어난다','소설가':'문장 하나로 누군가의 하루를 바꾼다','사진작가':'한 장면을 영원으로 남긴다','가수':'무대 위 스포트라이트 아래 노래한다','래퍼':'마이크 위에 자기 이야기를 뱉는다'});
    const LINE={'대기업':'부모님이 현수막 거신 날','외국계 기업':'높은 연봉과 수평적 문화','공기업·공공기관':'안정적인 삶의 시작','중견기업':'균형 잡힌 사회인','중소기업':'작지만 단단하게','스타트업':'성장하는 청춘','계약직·프리랜서':'아직은 시작 단계'};
    title=j.tier==='수행'?`🛕 ${tl} — 고요한 정진의 길을 걷고 있다`:j.tier==='종교'?(tl==='교주'?'🌑 사이비 교단의 교주 — 신도들의 삶 위에 선 위태로운 자리':`✝️ ${tl} — 소명을 따라 사람들을 섬기는 길`):j.tier==='프로'?`${(typeof PRO!=='undefined'&&PRO[j.kind]?PRO[j.kind].ico:'🏆')} ${tl} — 팬들의 함성 속에서 그라운드를 누비는 중`:j.tier==='정치'?`🏛️ ${tl} — ${tl==='국회의원'?'금배지를 달고 국정의 한복판에 섰다':'지역의 목소리를 전하는 정치인이 되었다'}`:`${PICON[tl]||'💼'} ${j.tier==='전문직'?'':j.tier+' '}${tl||'직장인'} — ${PLINE[tl]||LINE[j.tier]||'사회의 일원이 되었다'}`;
  }else if(S.stage==='prep'&&S.prep){
    title=S.prep.kind==='artist'?'🎭 무명 아티스트 — 무대를 꿈꾸며 아직 달리는 중':`📚 ${S.prep.title} 시험 준비생 — 합격을 향해 아직 도전 중`;
  }else if(S.stage==='prison'&&S.prison){
    title=`⛓️ ${prisonName(S.prison)}에서 맞이한 ${AGE_CAP}살 — 출소까지 ${S.prison.left}계절이 남았다`;
  }else if(S.stage==='trainee'&&S.trainee){
    title=`🍳 ${S.trainee.kind&&SHOPS[S.trainee.kind]?SHOPS[S.trainee.kind].n+' ':''}가게 수련생 — 언젠가 내 가게를 꿈꾸며`;
  }else if(S.stage==='grad')title='🔬 대학원생 — 연구실의 불빛 아래서';
  else if(S.stage==='univ')title='🎓 늦은 대학 생활 — 천천히 가는 중';
  else if(S.stage==='army')title=`🪖 군 복무 중 — ${AGE_CAP}살의 가을은 길다`;
  else if(S.money>=800)title='💼 알바로 모은 종잣돈 — 작은 가게를 열 준비';
  else if(S.stage==='hunt')title='📝 아직 취업 준비 중 — 오늘도 이력서 한 줄';
  else title='🌱 방황 중이지만 — 길은 아직 많다';
  sub=h>=70?`그래도 얼굴엔 웃음이 가득합니다. 행복한 ${AGE_CAP}살이에요.`:h>=40?`평범하게 흘러간 ${LIFE_YEARS}년. 그런대로 잘 컸어요.`:'마음 한구석이 공허합니다. 조금 더 따뜻하게 지켜봤더라면…';
  const e=$('end');e.hidden=false;
  e.innerHTML=`<div class="box"><div class="endimgwrap"></div><div style="font-size:42px">${S.male?'👨':'👩'}</div><h1>${S.full}, ${AGE_CAP}세</h1>
   <p><b>${title}</b></p><p>${sub}</p>
   <p class="hint">${S.married?`💍 ${ag(S)}세에 일찍 가정을 꾸렸습니다.${S.kidsList&&S.kidsList.length?' 👶 '+S.kidsList.map(k=>k.name+'('+(S.year-k.born)+'세)').join(', ')+'.':(S.kids?' 👶 아이 '+S.kids+'명.':'')}`:S.partner?'💕 곁에 소중한 연인이 있습니다.':'연애 중은 아니에요.'} ${S.dream?`꿈: ${S.dream}`:''}${S.trips?`<br>🌏 해외여행 ${S.trips}회: ${Object.keys(S.visited||{}).map(k=>DEST[k].n).join(', ')}`:''}${(S.delinq||0)>=40||(S.record||0)>0?`<br>😈 한때 일탈의 길을 걸었습니다 (생활기록부 ${S.record||0}회)`:''}${S.felony?'<br>⛓️ 전과가 남았습니다.':''}${politicsEpilogue()?'<br>'+politicsEpilogue():''}<br>
   학업 ${S.grade} · 체력 ${S.health} · 멘탈 ${S.mental} · 인맥 ${S.social} · 행복 ${S.happy} · 스펙 ${S.spec} · 자금 ${S.money}만원 · 신뢰 ${S.trust}</p>
   <ul>${S.hist.map(x=>`<li>${x}</li>`).join('')}</ul>
   <button class="primary" style="width:100%" onclick="location.reload()" id="again">새 인생 뽑기</button></div>`;
  $('again').onclick=()=>{try{localStorage.removeItem('god_life_v1')}catch(e){}newLife();e.hidden=true};
  showEndingImage(e,endingImageIds());
}

function endLife(kind){
  window._L=null;S.over=true;S.dead=kind;save();
  const hist=S.hist.slice(-4).map(x=>`<li>${x}</li>`).join('');
  const e=$('end');e.hidden=false;
  e.innerHTML=`<div class="box"><div class="endimgwrap"></div><div style="font-size:42px">🕯️</div><h1>${S.full}, ${S.year-2000}세</h1>
   <p><b>${kind==='order'?'신의 뜻에 따라 이야기가 끝났습니다.':kind==='self'?'스스로 내린 선택으로 이야기가 멈췄습니다.':'너무 힘든 시간 끝에 이야기가 멈췄습니다.'}</b></p>
   <p class="hint">${kind==='order'?'당신의 한마디가 한 사람의 인생을 멈췄습니다. 마음이 바뀌었다면 되돌릴 수 있어요.':kind==='self'?'이야기 속 선택이었지만, 이 무게를 가볍게 보지 말아 주세요. 마음이 바뀌었다면 되돌릴 수 있어요. 주인공은 힘들 때 누군가에게 털어놓고 도움을 받을 수 있었어요.':'💌 응원이 닿지 않았습니다. 힘든 시기에는 곁에서 손을 내밀어 주는 일이 가장 중요합니다.'}</p>
   <ul>${hist}</ul>
   <p class="hint">현실에서 힘든 마음이 든다면 혼자 견디지 말고 <b>자살예방 상담전화 109</b>(24시간)로 연락해 주세요.</p>
   <button class="primary" style="width:100%;margin-bottom:8px" id="undo">⏪ 직전 달로 되돌리기</button>
   <button style="width:100%" id="again">🔄 새 인생 뽑기</button></div>`;
  if(!LAST)$('undo').style.display='none';
  $('undo').onclick=()=>{S=JSON.parse(LAST);S.queued=null;S.over=false;S.dead=null;e.hidden=true;save();render()};
  $('again').onclick=()=>{try{localStorage.removeItem('god_life_v1')}catch(x){}e.hidden=true;newLife()};
  showEndingImage(e,endingImageIds(kind));
}
