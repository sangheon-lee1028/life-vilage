/* ===== 종교 활동: 교회(개신교) · 절(불교) · 성당(천주교) + 종교 행사 =====
 * 어느 종교도 우월하거나 열등하게 그리지 않는다. 마음의 안정·공동체·봉사 중심, 세 종교의 효과는 비슷하게 맞춘다.
 * 같은 종교를 여러 번 찾으면 그 종교가 '나의 종교'로 자리 잡고(S.faith), 4번째에 세례·수계·영세를 받는다.
 * 장면은 82-scenes-religion.js */
Object.assign(ACT,{religion:{n:'종교 활동',i:'🙏',fx:{}}});
Object.assign(SAY_OK,{religion:['마음이 편해지는 곳에 가 볼까.','잠깐 기도하고 싶어.','조용한 곳에서 마음을 정리하고 싶어.']});
Object.assign(SAY_NO,{religion:['오늘은 그냥 쉬고 싶어.','종교는 아직 잘 모르겠어.']});
Object.assign(NARR,{religion:n=>`${ga(n)} 마음을 가라앉히려 조용한 곳을 찾았다.`});
KEY.unshift(['religion',/교회|예배|절에|사찰|불교|성당|미사|천주교|기도|템플\s*스테이|종교|연등|성탄|부활절|법회/]);

const FAITH={christian:{n:'개신교',place:'교회',ico:'⛪',rite:'세례'},buddhist:{n:'불교',place:'절',ico:'🛕',rite:'수계'},catholic:{n:'천주교',place:'성당',ico:'⛪',rite:'영세'}};
const faithOf=s=>s.faith&&FAITH[s.faith];
function faithVisit(id){
  return s=>{
    s.rel=s.rel||{};s.rel[id]=(s.rel[id]||0)+1;
    const best=Object.keys(s.rel).sort((a,b)=>s.rel[b]-s.rel[a])[0];
    if(s.rel[best]>=2&&s.faith!==best){s.faith=best;s.hist.push(`${s.year} ${FAITH[best].n}와(과) 가까워졌다`)}
    if(s.rel[id]===4&&!s.faithDone){s.faithDone=1;const F=FAITH[id];s.hist.push(`${s.year} ${F.rite}를 받았다`);
      addLog(`🕊️ 오랜 발걸음 끝에 ${F.rite}를 받았다. 공동체의 따뜻한 축하 속에서 마음이 한결 단단해졌다. (행복 +6, 인맥 +4, 멘탈 +4)`,'big');applyFx({happy:6,social:4,mental:4})}
  };
}
/* 종교 행사는 믿는 종교와 계절에 따라 달라진다 */
function faithEvent(){
  const f=S.faith,se=S.season; // 0봄 1여름 2가을 3겨울
  if(f==='christian'){
    if(se===0)return {label:'🐣 부활절 예배',sc:'church',fx:{happy:3,mental:2,social:2},text:n=>`${ga(n)} 부활절 예배에서 삶은 달걀을 나누며 서로의 안부를 물었다.`};
    if(se===1)return {label:'🏕️ 여름 수련회',sc:'templestay',fx:{social:4,happy:3,health:1},text:n=>`${ga(n)} 교회 청년부 여름 수련회에서 밤늦도록 찬양하고 이야기를 나눴다.`};
    if(se===2)return {label:'🍎 추수감사 예배',sc:'church',fx:{mental:3,social:2},text:n=>`${ga(n)} 추수감사 예배에서 한 해를 돌아보며 고마운 사람들을 떠올렸다.`};
    return {label:'🎄 성탄 예배',sc:'xmas',fx:{happy:4,social:3,mental:2},text:n=>`${ga(n)} 성탄 전야 예배에서 촛불을 들고 캐럴을 불렀다. 마음이 따뜻해졌다.`};
  }
  if(f==='buddhist'){
    if(se===0)return {label:'🏮 부처님오신날 연등',sc:'lantern',fx:{happy:4,mental:3,social:2},text:n=>`${ga(n)} 부처님오신날에 연등을 달고 소원을 적었다. 거리마다 불빛이 번졌다.`};
    if(se===1)return {label:'🍃 템플스테이',sc:'templestay',fx:{mental:5,health:1},text:n=>`${ga(n)} 템플스테이에서 새벽 예불에 참여하고 차를 마시며 고요한 시간을 보냈다.`};
    if(se===2)return {label:'🍂 사찰 음악회',sc:'temple',fx:{mental:3,happy:3},text:n=>`${ga(n)} 단풍 든 사찰의 가을 음악회에서 풍경 소리를 들으며 마음을 쉬었다.`};
    return {label:'🥣 동지 팥죽 나눔',sc:'temple',fx:{social:3,happy:3,mental:2},text:n=>`${ga(n)} 동지에 절에서 팥죽을 나누며 이웃들과 따뜻한 겨울을 맞았다.`};
  }
  if(f==='catholic'){
    if(se===0)return {label:'🕯️ 부활 성야 미사',sc:'cathedral',fx:{mental:4,happy:2},text:n=>`${ga(n)} 부활 성야 미사에서 어둠 속의 촛불이 하나둘 번지는 모습을 보았다.`};
    if(se===1)return {label:'🌹 청년 모임·피정',sc:'templestay',fx:{social:3,mental:3},text:n=>`${ga(n)} 성당 청년 모임의 피정에서 조용히 자신을 돌아보는 시간을 가졌다.`};
    if(se===2)return {label:'🍁 위령 성월 기도',sc:'cathedral',fx:{mental:4},text:n=>`${ga(n)} 가을 위령 성월에 먼저 떠난 사람들을 떠올리며 기도했다.`};
    return {label:'🎄 성탄 미사',sc:'xmas',fx:{happy:4,social:2,mental:3},text:n=>`${ga(n)} 성탄 미사에서 성가대의 합창을 들으며 한 해를 마무리했다.`};
  }
  /* 종교가 아직 없을 때: 곁에서 구경하기 */
  const t=[{label:'🏮 연등 구경',sc:'lantern',fx:{happy:3,mental:2},text:n=>`${ga(n)} 연등 행렬을 구경하며 거리의 불빛에 빠져들었다.`},{label:'🎄 성탄 분위기 즐기기',sc:'xmas',fx:{happy:4,social:2},text:n=>`${ga(n)} 성탄절 분위기로 가득한 거리와 예배당의 캐럴을 구경했다.`}];
  return se===3?t[1]:se===0?t[0]:{label:'🙏 종교 행사 구경',sc:'temple',fx:{mental:2,happy:2},text:n=>`${ga(n)} 이웃 종교 행사를 구경하며 다양한 믿음의 모습을 마음에 담았다.`};
}

/* ---------- 이어지는 이벤트 ---------- */
const fa=s=>s.faith&&civ(s);
EVENTS.push(
ES('church',3,s=>fa(s)&&s.faith==='christian',s=>`교회 청년부에서 성가대 연습을 했다. 화음이 맞아 가는 순간 소름이 돋았다. (인맥 +3, 행복 +3)`,{social:3,happy:3}),
ES('church',2,s=>fa(s)&&s.faith==='christian'&&s.mental<=55,s=>`힘든 마음에 새벽 기도에 나갔다. 고요 속에서 눈물이 쏟아졌다. (멘탈 +5)`,{mental:5}),
ES('temple',3,s=>fa(s)&&s.faith==='buddhist',s=>`새벽 예불에 참여하고 사찰 음식으로 아침을 먹었다. 소박한데 속이 맑아진다. (멘탈 +4, 체력 +1)`,{mental:4,health:1}),
ES('lantern',2,s=>fa(s)&&s.faith==='buddhist'&&s.season===0&&(s.mo||0)===2,s=>`연등에 가족의 이름을 하나씩 적어 달았다. 바람에 흔들리는 불빛이 따뜻했다. (행복 +4, 멘탈 +2)`,{happy:4,mental:2}),
ES('cathedral',3,s=>fa(s)&&s.faith==='catholic',s=>`성당 청년 모임에서 같은 또래들과 신앙과 고민을 나눴다. 위로가 되는 시간이었다. (인맥 +3, 멘탈 +3)`,{social:3,mental:3}),
ES('cathedral',2,s=>fa(s)&&s.faith==='catholic'&&s.mental<=55,s=>`고해성사를 마치고 나오니 마음이 한결 가벼웠다. 털어놓는 일의 힘이 컸다. (멘탈 +5)`,{mental:5}),
ES('xmas',3,s=>civ(s)&&s.season===3&&(s.mo||0)===0,s=>`거리마다 성탄 장식이 환하다. 캐럴 소리에 걸음이 느려졌다. (행복 +3)`,{happy:3}),
ES('lantern',2,s=>civ(s)&&s.season===0&&(s.mo||0)===2&&s.year-2000>=15,s=>`연등 행렬이 지나가는 거리에 서서 한참을 구경했다. 종교와 상관없이 마음이 환해졌다. (행복 +3)`,{happy:3}),
ES('temple',2,s=>civ(s)&&!s.faith&&s.mental<=50,s=>`마음이 복잡해 무작정 고요한 곳을 찾아 한 시간을 앉아 있었다. 말없이 있는 시간이 위로가 됐다. (멘탈 +3)`,{mental:3}),
ES('church',2,s=>civ(s)&&!s.faith&&s.social>=40,s=>`친구가 자기 종교 모임에 같이 가자고 했다. 낯설었지만 따뜻하게 맞아 주었다. (인맥 +3, 행복 +2)`,{social:3,happy:2}),
ES('quarrel',2,s=>civ(s)&&s.faith&&(mid(s)||hi(s)),s=>`부모님과 종교 문제로 의견이 갈려 한참 이야기를 나눴다. 서로의 마음을 조금 더 알게 됐다. (멘탈 -2, 인맥 +1)`,{mental:-2,social:1})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
