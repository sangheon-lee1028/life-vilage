/* ===== 💎 프리미엄 성형: 외모의 한계를 넘어 '인형 같은 미녀 / 조각 같은 미남'(S등급)까지 =====
 * 기존 성형으로는 A(예쁨·잘생김)까지가 한계였다. A등급이 된 뒤 고가의 프리미엄 시술 5가지를 받으면 S등급이 된다.
 * 시술마다 비용이 크고 작은 부작용 위험이 있으며, 마지막 '마무리 미세 교정'은 앞선 시술을 3가지 이상 받은 뒤에야 가능하다. */
W3_MAP.looksdoll={scene:'beauty_clinic',pose:'sit'};
const PM={
 eye:{ico:'💎',n:'눈 정밀 리디자인',cost:1200,set:{eyeShape:'round',lid:'double',eyeTilt:'up'},txt:'눈매의 길이, 쌍꺼풀 폭, 앞트임까지 밀리미터 단위로 설계했다.'},
 face:{ico:'💎',n:'얼굴 윤곽·비율 리디자인',cost:2000,set:{jaw:'vline',faceShape:'oval',nose:'high'},txt:'광대와 턱선, 코의 높이를 황금비율에 맞춰 다듬었다.'},
 skin:{ico:'💎',n:'도자기 피부 시술 세트',cost:800,set:null,txt:'레이저와 필러, 영양 주사를 여러 차례 이어 피부를 도자기처럼 매끈하게 가꿨다.'},
 body:{ico:'💎',n:'전신 라인 정리',cost:1500,set:null,txt:'비율과 체형 라인을 조각하듯 정리하고 자세를 교정했다.'},
 final:{ico:'💎',n:'마무리 미세 교정(인형 완성)',cost:3000,set:{lips:'full',brow:'thin'},txt:'입술 라인, 눈썹 결, 미세한 좌우 균형까지 마지막 한 겹을 다듬었다.'}
};
const pmDone=()=>Object.keys((S.look&&S.look.pm)||{}).filter(k=>k!=='final').length;
const pmLock=k=>()=>{
  if(S.year-2000<19)return '만 19세부터 가능해요';
  if(!S.look||(S.look.grade!=='A'&&S.look.grade!=='S'))return '일반 성형으로 외모 A(예쁨·잘생김)까지 가꾼 뒤 받을 수 있어요';
  if(S.look.pm&&S.look.pm[k])return '이미 받았어요';
  if(k==='final'&&pmDone()<3)return '앞선 시술을 3가지 이상 받은 뒤에 가능해요';
  if(S.money<PM[k].cost)return `자금 ${PM[k].cost}만원 필요`;
  return null};
function pmDo(k){
  const P=PM[k];applyFx({money:-P.cost});
  if(Math.random()<.14){applyFx({happy:-4,mental:-6,health:-3});return `붓기와 멍이 예상보다 오래갔다. 결과는 나쁘지 않았지만 마음이 지쳤다. 시술은 완료되지 않아 다시 상담이 필요하다. (멘탈 -6, 체력 -3, -${P.cost}만원)`}
  const L={...S.look};L.pm={...(S.look.pm||{}),[k]:1};
  if(P.set)Object.assign(L,P.set);
  if(k==='eye')L.eyeShape=S.male?'narrow':'round';   // 사람다운 자연스러운 눈 (남자는 날카로운 눈매)
  if(k==='skin'){L.skin=LOOK_SKIN[0].c;L.skinN=LOOK_SKIN[0].n}
  if(k==='body'){L.body='fit';L.tier='elite';S.fit=Math.max(S.fit||50,82)}
  S.look=L;S.hist.push(`${S.year} 💎 ${P.n}`);applyFx({happy:10,mental:3});
  let up='';
  if(k==='final'&&L.grade!=='S'){L.grade='S';S.hist.push(`${S.year} 💎 외모가 달라졌다 (${gradeName('S',S.male)}) — 프리미엄 성형`);up=` 💎 거울 앞에서 한동안 말을 잇지 못했다. 마치 인형(조각상)처럼 흠잡을 데 없는 모습이었다. 외모는 이제 ${gradeName('S',S.male)}.`;applyFx({social:4,happy:10})}
  playD('looksdoll');
  return `${P.txt} 붓기가 가라앉자 거울 속의 얼굴이 한층 달라져 있었다.${up} (행복 +10, 멘탈 +3, -${P.cost}만원)`}
{
  const o0=DETAIL.looks.opts;
  DETAIL.looks.opts=()=>[...o0(),...Object.entries(PM).map(([k,v])=>({id:'pm_'+k,label:`${v.ico} ${v.n}`,desc:`프리미엄 · -${v.cost.toLocaleString()}만원 · 인형 같은 외모로${S.look&&S.look.pm&&S.look.pm[k]?' · ✅ 완료':''}`,kw:new RegExp(v.n.replace(/\(.*\)/,'').replace(/\s/g,'\s*')),sc:'looksdoll',fx:{},lock:pmLock(k),
   text:n=>`${ga(n)} 프리미엄 성형 센터의 상담실에서 의사와 긴 상담을 했다. 3D 시뮬레이션 속 얼굴은 이미 인형 같았다.`,after:s=>{addLog(pmDo(k),'big')}}))];
}
/* S등급 효과: 스타 연락 확률 증가, 길거리 스카우트 */
const _routeStepDoll=hookIn('routeStep');
_routeStepDoll.wrap=function(a,L){
  _routeStepDoll(a,L);
  if(S.over||S.dead||S.pending||!S.look||S.look.grade!=='S')return;
  if(CM_TITLES&&S.stage==='job'&&S.job&&CM_TITLES.includes(S.job.title)&&!S.celeb&&!S.partner&&!S.married&&!(S.cmCool>0)&&rtOf(S.job.title).lv>=1&&age()>=20&&Math.random()<.04){cmNew();S.pending='cm_contact';L('💌 화제의 스타에게서 개인 메시지가 도착했다.','big')}
};
DEX.push({id:'looksS',cat:'특별한 순간',ico:'💎',name:'인형 같은 외모',rar:5,hint:'프리미엄 성형으로 외모를 S등급(인형·조각 같은 외모)까지 올리기',desc:'성형의 한계를 넘어, 인형처럼 흠잡을 데 없는 모습이 되었다.',test:()=>!!(S.look&&S.look.grade==='S')});
/* 체형 도감: 운동 점수 80 이상(몸/몸매 엄청 좋음) */
DEX.push({id:'bodyElite',cat:'특별한 순간',ico:'💪',name:'몸 엄청 좋음',rar:4,hint:'운동 점수를 80 이상으로 올리기 (운동·훈련을 꾸준히)',desc:'철저한 관리 끝에 사람들이 돌아볼 만큼 몸이 완성됐다.',test:()=>!!(S.look&&S.look.tier==='elite')});
