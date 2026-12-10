/* ===== 🌟 재능 · 시작 뽑기 (인생 마을 전용) =====
 * 새 인생을 시작할 때 재능 분야 1개를 뽑는다. 확률은 그 분야로 갈 수 있는 직업 루트 수에 비례한다.
 * 화면에는 재능 이름 한 줄만 보이고, 누르면 그 분야의 직업 후보가 나온다. (어떤 길로 갈지는 학창 시절의 선택이 정한다)
 * 함께 뽑는 것: 집안 25/50/25 · 외모 25/50/25 · 지역 서울40/경기30/지방30 · 운동 좋아함 50% · 도박 좋아함 10% */
const TALENTS=[
 {id:'med',field:'의료',ico:'⚕️',name:'사람을 돌보는 손',w:6,jobs:['정신과 의사','치과의사','한의사','수의사','약사','간호사']},
 {id:'law',field:'법·행정',ico:'⚖️',name:'옳고 그름을 가리는 눈',w:6,jobs:['법조인 (변호사부터)','외교관','정보요원','경찰관','소방관','정치인']},
 {id:'fin',field:'금융·경영',ico:'💰',name:'숫자를 읽는 감각',w:2,jobs:['회계·세무사','금융인']},
 {id:'it',field:'IT·공학',ico:'💻',name:'원리를 파고드는 머리',w:3,jobs:['개발자','엔지니어','건축·정비']},
 {id:'sport',field:'운동',ico:'🏅',name:'지치지 않는 몸',w:4,jobs:['축구선수','야구선수','농구선수','수영선수']},
 {id:'army',field:'군',ico:'🎖️',name:'명령에 흔들리지 않는 강단',w:4,jobs:['특수부대','전투기 조종사','장교','부사관']},
 {id:'star',field:'스타·공연',ico:'🎭',name:'시선을 끄는 존재감',w:4,jobs:['미스코리아','아이돌','배우','마술사','곡예사']},
 {id:'music',field:'음악',ico:'🎤',name:'마음을 울리는 목소리',w:3,jobs:['가수','래퍼','피아니스트']},
 {id:'media',field:'미디어',ico:'🎬',name:'세상에 이야기를 전하는 감각',w:3,jobs:['크리에이터','기자','프로게이머']},
 {id:'art',field:'예술·창작',ico:'🎨',name:'세상을 다르게 보는 눈',w:5,jobs:['영화감독','화가·사진작가','디자이너']},
 {id:'sci',field:'과학',ico:'🔭',name:'끝까지 파고드는 호기심',w:3,jobs:['NASA 연구원','극지 연구원','해양 탐사원']},
 {id:'trip',field:'탐험·여행',ico:'🧭',name:'낯선 곳으로 향하는 발걸음',w:3,jobs:['고고학자','승무원','여행 가이드']},
 {id:'edu',field:'교육',ico:'📚',name:'가르치며 크는 마음',w:2,jobs:['교사','상담원']},
 {id:'cook',field:'요리·음료',ico:'🍳',name:'맛을 만드는 손',w:3,jobs:['소믈리에','요리','바리스타']},
 {id:'care',field:'서비스·돌봄',ico:'🌿',name:'사람과 생명을 돌보는 마음',w:2,jobs:['미용사','농부','어린이집 교사']},
 {id:'faith',field:'믿음',ico:'🙏',name:'흔들리지 않는 믿음',w:2,jobs:['목사 (신학생부터)','스님 (행자부터)'],note:'중학교 때 길을 정해요'}
];
const TALENT_BY=Object.fromEntries(TALENTS.map(t=>[t.id,t]));
function pickTalent(){let r=Math.random()*TALENTS.reduce((s,t)=>s+t.w,0);for(const t of TALENTS){if((r-=t.w)<=0)return t}return TALENTS[0]}
/* 집안 25/50/25 · 지역 서울40/경기30/지방30 */
pickFamily=()=>{const r=Math.random();return r<.25?'rich':r<.75?'mid':'poor'};
pickRegion=()=>{
  const r=Math.random(),by=n=>REGIONS.find(x=>x.n===n);
  if(r<.4)return by('서울');
  if(r<.7)return Math.random()<.8?by('경기'):by('인천');   /* 인천은 경기권 */
  const pool=REGIONS.filter(x=>!['서울','경기','인천'].includes(x.n));let t=pool.reduce((s,x)=>s+x.w,0)*Math.random();
  for(const x of pool){if((t-=x.w)<=0)return x}return pool[0];
};
/* 새 인생: 재능 · 외모 25/50/25 · 운동 · 도박 */
(function(){const _nl=hookIn('newLife');_nl.wrap=function(){
  _nl.apply(this,arguments);
  try{
    const t=pickTalent();S.talent=t.id;
    S.sportLike=Math.random()<.5;S.gambleLike=Math.random()<.1;
    if(S.look){const g=Math.random();S.look.grade=g<.25?'C':g<.75?'B':'A'}
    save();render();
  }catch(e){console.warn('talent',e)}
}})();
/* ---- 재능 표시 · 직업 후보 창 ---- */
function talentDraw(){
  const card=document.getElementById('trait');if(!card||!S||!S.talent)return;
  let b=document.getElementById('talentchip');
  if(!b){b=document.createElement('button');b.id='talentchip';b.type='button';b.onclick=talentOpen;card.parentNode.insertBefore(b,card.nextSibling)}
  const t=TALENT_BY[S.talent];if(!t)return;b.innerHTML=`<span>${t.ico}</span><b>${t.field}: ${t.name}</b><i>직업 후보 보기</i>`;
}
function talentOpen(){
  const t=TALENT_BY[S&&S.talent];if(!t)return;
  let ov=document.getElementById('tlov');
  if(!ov){ov=document.createElement('div');ov.id='tlov';document.body.appendChild(ov);ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('[data-tlclose]'))ov.hidden=true})}
  ov.innerHTML=`<div class="tlbox"><div class="tlhd"><b>${t.ico} ${t.field}: ${t.name}</b><button type="button" class="tb" data-tlclose>닫기</button></div><p class="tlnote">이 재능으로 갈 수 있는 직업 후보예요. 어떤 길로 갈지는 학창 시절의 선택이 정해요.</p><div class="tljobs">${t.jobs.map(j=>`<span>${j}</span>`).join('')}</div>${t.note?`<p class="tlnote2">${t.note}</p>`:''}</div>`;
  ov.hidden=false;
}
(function(){const _r=hookIn('render');_r.wrap=function(){const v=_r.apply(this,arguments);try{talentDraw()}catch(e){}return v}})();
