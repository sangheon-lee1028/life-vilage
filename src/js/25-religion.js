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
/* 종교 행사는 믿는 종교와 계절에 따라 달라진다 */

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
