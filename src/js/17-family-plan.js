/* ===== 가족 계획 (결혼 후): 마음먹기 · 육아 준비 · 입양 알아보기 · 둘이 보내기 =====
 * 아이는 '낳기'를 직접 시키는 것이 아니라 가족으로 찾아온다. 표현은 일상·감정 위주.
 * 결혼 상태, 19세 이상, 식구 3명까지. 새 식구는 addKid(20-choices.js)로 들어온다. 장면은 77-scenes-family-plan.js */
Object.assign(ACT,{familyplan:{n:'가족 계획',i:'👨‍👩‍👧',fx:{}}});
Object.assign(SAY_OK,{familyplan:['우리 가족이 늘어나면 좋겠다.','같이 이야기해 볼까.','새 식구를 맞이할 준비를 해 볼게.']});
Object.assign(SAY_NO,{familyplan:['아직은 둘이 지내고 싶어.','조금 더 생각해 볼게.']});
Object.assign(NARR,{familyplan:n=>`${ga(n)} 배우자와 앞으로의 가족에 대해 이야기를 나눴다.`});
KEY.unshift(['familyplan',/가족\s*계획|아이\s*(를\s*)?(갖|가지|만들|입양|원해)|아기\s*(를\s*)?(갖|가지|만들)|새\s*식구|임신\s*준비/]);

const FAMILY_MAX=3;
const kidsN=()=>(S.kidsList||[]).length;
DETAIL.plan={group:true,title:'👨‍👩‍👧 가족 계획',opts:()=>[
 GOX('familyplan','💞 가족을 늘리기로 마음먹기','몇 계절 안에 새 식구가 찾아올 거예요 (-100만원)','try',()=>kidsN()>=FAMILY_MAX?'식구가 이미 가득해요':(S.planT>0?'이미 마음먹었어요':null)),
 GOX('familyplan','🍼 육아 준비하기','-30만원 · 새 식구가 올 확률 ↑ · 부담 ↓','prepare',()=>S.prepared?'이미 준비했어요':null),
 GOX('familyplan','🤝 입양 알아보기','-150만원 · 3계절 뒤 새 식구를 맞이해요','adopt',()=>kidsN()>=FAMILY_MAX?'식구가 이미 가득해요':(S.adoptT>0?'절차가 진행 중이에요':null)),
 GOX('familyplan','💑 지금은 둘이 보내기','4계절 동안 행복 ↑ · 새 식구 소식은 잠시 쉬어요','wait')]};

function familyAction(a,L,n){
  if(a!=='familyplan')return;
  const id=S.lastDetailId||'try';S.lastDetailId=null;
  const play=sc=>{V.act=sc;V.start=performance.now();V.until=V.start+SCENE_MS};
  if(id==='try'){S.planT=6;S.waitT=0;applyFx({happy:4,mental:1});S.hist.push(`${S.year} 가족을 늘리기로 마음먹었다`);L('💞 배우자와 마주 앉아 가족을 늘려 보기로 마음먹었다. 서로 손을 꼭 잡았다. 앞으로 몇 계절 안에 소식이 있을지도 모른다. (행복 +4, 멘탈 +1)','big');play('familytalk')}
  if(id==='prepare'){S.prepared=true;applyFx({money:-30,health:3,mental:2});L('🍼 육아 책을 읽고 집을 정리하고 규칙적인 생활을 시작했다. 새 식구를 맞이할 마음의 준비가 되어 간다. (체력 +3, 멘탈 +2, -30만원)','big');play('shopmall')}
  if(id==='adopt'){S.adoptT=3;S.waitT=0;applyFx({money:-150,mental:-1,happy:2});S.hist.push(`${S.year} 입양을 알아보기 시작했다`);L('🤝 입양 기관을 찾아 상담을 받았다. 서류와 교육을 거쳐 몇 계절 뒤 새 식구를 만날 수 있을 것이다. (-150만원, 행복 +2, 멘탈 -1)','big');play('counseling')}
  if(id==='wait'){S.waitT=4;S.planT=0;applyFx({happy:3});L('💑 당분간은 둘이서 시간을 보내기로 했다. 오랜만에 신혼처럼 여유를 즐겨 본다. (행복 +3, 4계절 동안 매 계절 행복 +2)','big');play('dateriver')}
}
/* tick 에서 호출: 마음먹은 동안 새 식구가 찾아오는지, 입양 절차 진행, 둘이 보내기 보너스 */
function arrive(L,how){
  const prep=S.prepared,cost=prep?-50:-100;addKid(S);
  const k=S.kidsList[S.kidsList.length-1];
  if(how==='adopt'){k.born=S.year-ri(0,2)}
  applyFx({happy:10,mental:prep?-1:-3,money:cost});S.prepared=false;S.planT=0;
  S.hist.push(`${S.year} ${k.name}${batch(k.name)?'이':'가'} 새 식구가 되었다`);
  L(`🍼 ${k.name}${batch(k.name)?'이':'가'} 우리 가족이 되었다! 집 안이 갑자기 환해졌다. (행복 +10, 멘탈 ${prep?-1:-3}, ${cost}만원)`,'big');
  V.act='babyroom';V.start=performance.now();V.until=V.start+SCENE_MS;
}
function familyUpkeep(){
  const L=(t,c)=>addLog(t,c);
  if(S.waitT>0){S.waitT--;if(S.married)applyFx({happy:2})}
  if(!S.married||['army','prison'].includes(S.stage)){S.planT=0;S.adoptT=0;return}
  if(S.planT>0){
    S.planT--;
    if(kidsN()<FAMILY_MAX){
      if(Math.random()<(S.prepared?.5:.34))arrive(L,'try');
      else if(S.planT===0){L('아직은 소식이 없다. 조급해하지 않고 서로를 다독였다. (멘탈 -1)','');applyFx({mental:-1})}
    }
  }
  if(S.adoptT>0){S.adoptT--;if(S.adoptT===0&&kidsN()<FAMILY_MAX)arrive(L,'adopt')}
}
/* ---------- 이어지는 이벤트 ---------- */
EVENTS.push(
ES('shopmall',3,s=>civ(s)&&s.married&&s.planT>0,s=>`쇼핑몰의 아기 옷 코너 앞에서 둘 다 발길이 멈췄다. 눈이 마주쳐 웃음이 터졌다. (행복 +3)`,{happy:3}),
ES('familytalk',2,s=>civ(s)&&s.married&&s.planT>0,s=>`저녁에 둘이 앉아 앞으로의 가족에 대해 이야기를 나눴다. 걱정도 기대도 많다. (멘탈 +2, 행복 +2)`,{mental:2,happy:2}),
ES('counseling',2,s=>civ(s)&&s.married&&s.adoptT>0,s=>`입양 기관의 교육을 함께 들었다. 책임이 더 선명해졌다. (멘탈 -1, 행복 +2)`,{mental:-1,happy:2}),
ES('dateriver',3,s=>civ(s)&&s.married&&s.waitT>0,s=>`아이 없이 둘이서 늦은 저녁 산책을 했다. 이 시간도 참 소중하다. (행복 +4, 멘탈 +2)`,{happy:4,mental:2})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
