/* ===== 상황별 인생 행동: (퇴사·이직·독립·유학·편입은 마을 판에서 없앴다) =====
 * 버튼은 지금 상황에 맞을 때만 나온다(renderQuick). 큰 결정은 ask 확인창을 거친다(issue).
 * 실행은 tick → lifeAction(). 장면은 75-scenes-life.js. */
/* ---------- 패널 ---------- */
const HOMES={goshiwon:{n:'고시원',dep:10,rent:10},share:{n:'쉐어하우스',dep:30,rent:15},oneroom:{n:'원룸',dep:80,rent:25},parents:{n:'본가',dep:0,rent:0}};
const GO=(act,label,desc,detail)=>({id:detail?act+'_'+detail:act,act:true,actId:act,detail:detail||null,label,desc,lock:()=>invalid(act)});

/* ---------- 실행 ---------- */
function lifeAction(a,L,n){}   // 지금은 이 파일에서 따로 하는 행동이 없다(퇴사·이직·독립·유학·편입은 마을 판에서 없앴다). 호출하는 쪽을 그대로 두려고 빈 함수로 남겼다
/* tick 에서 호출: 독립 월세와 이별·퇴사 후 시간 경과 */
function lifeUpkeep(){
  ['brkT','quitT'].forEach(k=>{if(S[k]>0)S[k]--});
  const h=S.home;if(h&&h!=='parents'&&!S.married&&!['army','prison'].includes(S.stage)){
    const H=HOMES[h];if(H){applyFx({money:-H.rent,happy:1});if(h==='goshiwon')applyFx({mental:-1});if(h==='share')S.social=cl(S.social+1)}}
}
/* ---------- 이어지는 이벤트 ---------- */
EVENTS.push(
ES('dorm',3,s=>civ(s)&&(s.brkT||0)>0,s=>`헤어진 연인과 찍은 사진을 정리했다. 마음 한쪽이 먹먹하다. (멘탈 -3)`,{mental:-3}),
ES('hangang',3,s=>civ(s)&&(s.brkT||0)>0,s=>`친구들이 불러내 치킨을 사 주며 위로해 줬다. 괜히 눈물이 났다. (멘탈 +5, 인맥 +2)`,{mental:5,social:2}),
ES('restday',2,s=>civ(s)&&(s.quitT||0)>0,s=>`퇴사 후 처음 맞는 평일 아침. 낯설지만 홀가분하다. (멘탈 +4, 행복 +3)`,{mental:4,happy:3}),
ES('tuition',2,s=>civ(s)&&(s.quitT||0)>0&&s.money<150,s=>`통장 잔고를 보고 한숨이 나왔다. 슬슬 다음 일을 알아봐야겠다. (멘탈 -3)`,{mental:-3}),
ES('dorm',3,s=>civ(s)&&s.home&&s.home!=='parents'&&!s.married,s=>`혼자 사는 방에서 라면을 끓였다. 조용하지만 이 자유가 좋다. (행복 +2, 멘탈 +1)`,{happy:2,mental:1}),
ES('tuition',2,s=>civ(s)&&s.home&&s.home!=='parents'&&!s.married&&s.money<80,s=>`월세날이 다가오는데 통장이 비어 간다. 어른의 무게가 어깨에 얹혔다. (멘탈 -3)`,{mental:-3}),
ES('housework',2,s=>civ(s)&&s.home==='share'&&!s.married,s=>`쉐어하우스 룸메이트들과 청소 당번을 두고 티격태격했지만 밤엔 같이 야식을 먹었다. (인맥 +3, 행복 +2)`,{social:3,happy:2}),
ES('firstday',2,s=>isJob(s)&&s.hist&&s.hist.some(h=>h.includes('이직 성공'))&&(s.stageT||0)<=2,s=>`새 회사에서 첫 출근. 이름표를 새로 달고 다시 막내가 됐지만 경력 덕에 금방 적응했다. (행복 +4, 스펙 +2)`,{happy:4,spec:2})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
