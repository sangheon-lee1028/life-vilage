/* ===== 상황별 인생 행동: 이별 · 파혼/이혼 · 퇴사 · 이직 · 독립 · 유학 · 편입 =====
 * 버튼은 지금 상황에 맞을 때만 나온다(renderQuick). 큰 결정은 ask 확인창을 거친다(issue).
 * 실행은 tick → lifeAction(). 장면은 75-scenes-life.js. */
Object.assign(ACT,{
 breakup:{n:'이별',i:'💔',fx:{}},divorce:{n:'파혼·이혼',i:'💔',fx:{}},quit:{n:'퇴사',i:'🚪',fx:{}},jobchange:{n:'이직',i:'🔄',fx:{}},
 moveout:{n:'독립·이사',i:'🏠',fx:{}},abroad:{n:'유학',i:'🌏',fx:{}},transfer:{n:'편입',i:'🔁',fx:{}}
});
Object.assign(SAY_OK,{
 breakup:['…이제 정리해야겠지.','더는 못 버티겠어.'],divorce:['…각자의 길을 가는 게 맞는 것 같아.','오래 고민했어.'],
 quit:['사표… 던져 볼까.','이제 그만 쉬고 싶어.'],jobchange:['더 나은 곳을 찾아볼게.','이력서 업데이트해야겠다.'],
 moveout:['나만의 공간이 생기는 거네!','독립… 해볼까.'],abroad:['더 넓은 세상을 보고 싶어.','가방 싸야겠다!'],transfer:['더 좋은 학교로 가 볼 거야.','편입 준비… 해 보자.']
});
Object.assign(SAY_NO,{
 breakup:['헤어지는 건 싫어.','아직 좋아해.'],divorce:['그건 안 돼…'],quit:['지금은 못 그만둬.','먹고살아야지.'],jobchange:['지금 회사도 나쁘지 않아.'],
 moveout:['아직 집이 편해.'],abroad:['해외는 무서워…'],transfer:['지금 학교도 괜찮아.']
});
Object.assign(NARR,{
 breakup:n=>`${ga(n)} 오래 고민한 끝에 이별을 말하기로 했다.`,divorce:n=>`${ga(n)} 힘든 결심을 안고 배우자와 마주 앉았다.`,
 quit:n=>`${ga(n)} 사표를 쓰기로 마음먹었다.`,jobchange:n=>`${ga(n)} 새로운 회사를 찾아 이력서를 다듬었다.`,
 moveout:n=>`${ga(n)} 집을 나와 혼자 살아 볼 준비를 했다.`,abroad:n=>`${ga(n)} 해외에서 공부해 보기로 결심했다.`,transfer:n=>`${ga(n)} 더 나은 학교를 목표로 편입을 준비했다.`
});
/* 말 명령: '그만둬'가 자퇴로 먼저 잡히지 않게 맨 앞에 둔다 */
KEY.unshift(
 ['divorce',/이혼|파혼|갈라서|갈라지/],
 ['breakup',/이별|헤어져|헤어지|차\s*버려|연애\s*(끝|그만)/],
 ['quit',/퇴사|사표|회사\s*(를\s*)?(그만|관)/],
 ['jobchange',/이직|회사\s*(를\s*)?옮|직장\s*(을\s*)?옮/],
 ['moveout',/독립|자취|이사|집\s*(을\s*)?나가|원룸|고시원|쉐어하우스/],
 ['abroad',/유학|교환\s*학생|어학\s*연수|워킹\s*홀리데이|워홀/],
 ['transfer',/편입|대학\s*(을\s*)?옮|학교\s*(를\s*)?옮/]);

/* ---------- 패널 ---------- */
const HOMES={goshiwon:{n:'고시원',dep:10,rent:10},share:{n:'쉐어하우스',dep:30,rent:15},oneroom:{n:'원룸',dep:80,rent:25},parents:{n:'본가',dep:0,rent:0}};
const GO=(act,label,desc,detail)=>({id:detail?act+'_'+detail:act,act:true,actId:act,detail:detail||null,label,desc,lock:()=>invalid(act)});

/* ---------- 실행 ---------- */
function lifeAction(a,L,n){
  const id=S.lastDetailId;S.lastDetailId=null;
  if(a==='breakup'&&!meetMomentStart(a,L,n)){
    S.partner=false;S.brkT=4;applyFx({happy:-10,mental:-8});S.hist.push(`${S.year} 연인과 이별`);
    L(`이별을 전했다. 서로 한참 말이 없었다. 💔 (행복 -10, 멘탈 -8)`,'big');V.act='breakup';V.start=performance.now();V.until=V.start+SCENE_MS;
  }
  if(a==='divorce'){
    const kids=(S.kidsList||[]).length;S.married=false;S.partner=false;S.brkT=6;
    applyFx({happy:-12,mental:-12,money:-100});(S.kidsList||[]).forEach(k=>k.bond=cl((k.bond||40)-12));
    S.hist.push(`${S.year} ${kids?'이혼':'파혼'}`);
    L(`${kids?'이혼 서류에 도장을 찍었다. 아이를 생각하면 마음이 무겁다':'결혼 생활을 정리했다. 함께한 시간이 스쳐 갔다'}… (행복 -12, 멘탈 -12, -100만원${kids?', 아이와의 유대 -12':''})`,'big');
    V.act='divorce';V.start=performance.now();V.until=V.start+SCENE_MS;
  }
  if(a==='transfer'){
    const cur=lvOf(S.tier),p=Math.max(.1,Math.min(.8,.15+(S.grade-55)/100+S.spec/250+(hasT('diligent')?.08:0)));
    V.act='cram';V.start=performance.now();V.until=V.start+SCENE_MS;
    if(Math.random()<p){
      const up=TIERS.filter(t=>t.lv<cur).sort((x,y)=>y.lv-x.lv),to=(up.find(t=>t.lv===cur-1)||up[0]);
      S.tier=to.n;if(!(S.univLen>8))S.univLen=UNIV_LEN;if(cur===5){S.univLen=Math.max(S.univLen,(S.univT||0)+8)}
      applyFx({happy:10,mental:4,spec:3,social:-3});S.transferT=3;S.hist.push(`${S.year} ${to.n}로 편입`);
      L(`편입에 합격했다! ${to.n}의 새 학생증을 받았다. 🎓 (행복 +10, 멘탈 +4, 스펙 +3, 인맥 -3)`,'big');V.act='univgrad';
    }else{applyFx({mental:-5,happy:-4});L(`편입 시험에서 아쉽게 떨어졌다. 시간이 아까웠지만 다음을 기약했다. (멘탈 -5, 행복 -4)`,'big')}
  }
}
/* tick 에서 호출: 독립 월세와 이별·퇴사 후 시간 경과 */
function lifeUpkeep(){
  ['brkT','quitT','abroadT','transferT'].forEach(k=>{if(S[k]>0)S[k]--});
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
ES('airport',2,s=>civ(s)&&(s.abroadT||0)>0,s=>`해외에서 만난 친구가 안부 메시지를 보내왔다. 그 도시가 문득 그리워졌다. (인맥 +3, 행복 +2)`,{social:3,happy:2}),
ES('campus',2,s=>uni(s)&&(s.transferT||0)>0,s=>`새 학교 캠퍼스가 낯설어 강의실을 찾다 길을 헤맸다. 그래도 설렌다. (멘탈 -1, 행복 +2)`,{mental:-1,happy:2}),
ES('firstday',2,s=>isJob(s)&&s.hist&&s.hist.some(h=>h.includes('이직 성공'))&&(s.stageT||0)<=2,s=>`새 회사에서 첫 출근. 이름표를 새로 달고 다시 막내가 됐지만 경력 덕에 금방 적응했다. (행복 +4, 스펙 +2)`,{happy:4,spec:2})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
