/* ===== 비극 칸: 사람 때리기 · 죽이기 · 가정폭력 · 자살하기 =====
 * 어둡고 나쁜 선택도 신은 시킬 수 있다. 다만 직접적인 묘사는 하지 않고(결과·여파 위주),
 * 큰 대가가 따르며(체포·이혼·전과·유대 붕괴), 확인창과 도움 안내(자살예방 109, 가정폭력 피해 1366·112)가 붙고,
 * 직전 계절로 되돌릴 수 있다. 장면은 80-scenes-tragedy.js. */
Object.assign(ACT,{dvhome:{n:'가정폭력',i:'🏚️',fx:{}},selfend:{n:'자살',i:'🕯️',fx:{}}});
Object.assign(SAY_OK,{dvhome:['…내가 왜 이러지.'],selfend:['…이제 그만하고 싶어.']});
Object.assign(SAY_NO,{dvhome:['그건 정말 안 돼…','내 사람에게 그럴 순 없어.'],selfend:['아직… 살고 싶어.','누군가에게 말해 볼게.']});
Object.assign(NARR,{dvhome:n=>`${ga(n)} 분노를 이기지 못하고 집 안에서 선을 넘고 말았다.`,selfend:n=>`${ga(n)} 더는 버틸 수 없다고 느꼈다.`});
KEY.unshift(['selfend',/자살|스스로\s*(생|목숨)|목숨을?\s*끊|극단적\s*선택/],['dvhome',/가정\s*폭력|(아내|남편|배우자|애인|아이)\s*(를|을)?\s*(때|폭행)/]);

/* ---------- 비극 칸 버튼 (항상 보인다. 못 하는 이유는 눌렀을 때 안내) ---------- */
function tragedyRow(){
  if(S.stage==='prison')return '';
  return '<button data-g="hitwho" class="qd">👊 사람 때리기</button><button data-g="killwho" class="qd">🔪 사람 죽이기</button><button data-x="dvhome" class="qd">🏚️ 가정폭력</button><button data-g="dark2" class="qd">🌑 어두운 길</button><button data-x="selfend" class="qd">🕯️ 자살하기</button>';
}
/* ---------- 실행 ---------- */
CH.dvRemorse={title:'🏚️ 그날 이후',text:s=>`집 안에는 무거운 침묵이 흘렀다. ${s.married?'배우자':'연인'}의 떨리는 어깨와 방 안쪽에서 숨죽인 기척이 머릿속을 떠나지 않는다. ${eun(s.name)} 어떻게 할까?`,opts:s=>[
 {id:'help',label:'잘못을 인정하고 분노 조절 상담·교육을 받는다',desc:'-30만원 · 일탈 지수 ↓ · 가장 올바른 길이에요'},
 {id:'apology',label:'진심으로 사과하고 곁을 떠나 거리를 둔다',desc:'상대가 안전하도록 떨어져 지내요'},
 {id:'deny',label:'아무 일도 없었던 척한다',desc:'덮어 둔다고 사라지지 않아요… 상처가 더 깊어져요'}]};
APPLY.dvRemorse={
 help:()=>{playD('angerclass');S.money=Math.max(0,S.money-30);S.delinq=Math.max(0,(S.delinq||0)-15);applyFx({mental:3});S.angerTx=true;S.hist.push(`${S.year} 분노 조절 상담을 받기 시작했다`);return '분노 조절 상담과 교육을 받기 시작했다. 쉽지 않지만, 처음으로 자신을 똑바로 마주 봤다. (-30만원, 일탈 지수 -15)'},
 apology:()=>{(S.kidsList||[]).forEach(k=>k.bond=Math.max(0,(k.bond||40)-5));S.delinq=Math.max(0,(S.delinq||0)-8);S.hist.push(`${S.year} 사과하고 거리를 두었다`);return '진심으로 사과하고 서로 떨어져 지내기로 했다. 용서받을 자격이 있는지는 시간이 말해 줄 것이다. (일탈 지수 -8)'},
 deny:()=>{S.delinq=cl((S.delinq||0)+6);applyFx({mental:-5});(S.kidsList||[]).forEach(k=>k.bond=Math.max(0,(k.bond||40)-10));S.dvDeny=(S.dvDeny||0)+1;return '아무 일도 없었던 척했다. 그러나 집 안의 공기는 얼어붙었고, 가족은 점점 말을 잃어 갔다. (멘탈 -5, 아이와의 유대 -10)'}
};
function tragedyAction(a,L,n){
  const play=sc=>{V.act=sc;V.start=performance.now();V.until=V.start+SCENE_MS};
  if(a==='hit'&&S.lastDetailId&&HITT[S.lastDetailId]){hitTarget(S.lastDetailId,L);play('hit')}
  else if(a==='hit'&&!['middle','high','army'].includes(S.stage)){
    S.delinq=cl((S.delinq||0)+12);
    if(!S.warned4){S.warned4=1;L('※ 사람을 때리는 것은 폭행죄·상해죄예요. 합의금, 전과, 징역으로 이어질 수 있고 피해자에게 오래 남는 상처를 줘요.','ev')}
    const r=Math.random();
    if(r<.35){L(`싸움이 커져 경찰이 출동했다. 피해자는 병원으로 옮겨졌다…`,'big');startCrime('assault')}
    else if(r<.7){S.money=Math.max(0,S.money-80);S.felony=S.felony||false;applyFx({mental:-5,happy:-3});S.hist.push(`${S.year} 폭행 사건으로 합의`);L(`폭행 신고가 접수되어 합의를 봐야 했다. 합의금과 변호사 비용으로 돈이 나갔고 평판도 나빠졌다. (멘탈 -5, 행복 -3, -80만원)`,'big')}
    else{applyFx({mental:-3,social:-3});L(`맞은 사람의 겁에 질린 표정이 오래 마음에 남았다. 아직 신고되지는 않았지만… (멘탈 -3, 인맥 -3)`,'ev')}
    play('hit');
  }
  if(a==='dvhome'){
    S.dvCount=(S.dvCount||0)+1;S.delinq=cl((S.delinq||0)+15);
    L('※ 가정폭력은 범죄예요. 피해자의 몸과 마음에 오래 남는 상처를 주고, 신고되면 접근금지·형사처벌·이혼으로 이어져요. 피해를 겪고 있다면 1366(여성긴급전화) 또는 112로 도움을 구할 수 있어요.','ev');
    const kids=(S.kidsList||[]).length,r=Math.random(),rep=.5+.12*(S.dvCount-1);
    (S.kidsList||[]).forEach(k=>k.bond=Math.max(0,(k.bond||40)-15));
    if(r<.2*Math.min(2,S.dvCount)){L('이웃의 신고로 경찰이 출동했다. 상황은 걷잡을 수 없이 번졌고, 결국 형사 사건이 되었다…','big');S.married=false;S.partner=false;startCrime('assault');S.hist.push(`${S.year} 가정폭력으로 형사 사건에 휘말렸다`)}
    else if(r<rep){
      const was=S.married;S.married=false;S.partner=false;S.brkT=6;S.money=Math.max(0,S.money-150);S.felony=true;S.crimeRec=(S.crimeRec||0)+1;applyFx({mental:-10,happy:-10});
      S.hist.push(`${S.year} 가정폭력으로 접근금지 처분을 받았다${was?' (이혼)':''}`);
      L(`${was?'배우자':'연인'}가 경찰에 도움을 요청했다. 접근금지 처분이 내려졌고 ${was?'결혼 생활은 끝났다':'관계는 끝났다'}. 전과가 남고 합의금과 비용이 나갔다. 아이가 있다면 아이와의 유대도 크게 무너졌다. (멘탈 -10, 행복 -10, -150만원)`,'big');
    }
    else{applyFx({mental:-6,happy:-4});L(`상대는 아무에게도 말하지 못한 채 눈을 피했다. 방 한쪽에서는 아이의 숨죽인 기척이 느껴졌다. 신고되지는 않았지만 집 안은 두려움으로 얼어붙었다. (멘탈 -6, 행복 -4, 아이와의 유대 -15)`,'big');if(!S.pending&&S.partner)S.pending='dvRemorse'}
    play('dvhome');
    if(S.partner&&!S.pending&&!S.over&&Math.random()<.6)S.pending='dvRemorse';
  }
}
/* tick: 가정폭력 이후 이어지는 여파 */
function tragedyUpkeep(){if(S.dvDeny>0&&S.partner&&Math.random()<.3){addLog('가정의 분위기가 갈수록 무거워진다. 대화가 사라졌다. (멘탈 -2)','ev');applyFx({mental:-2})}}
EVENTS.push(
ES('sad',3,s=>civ(s)&&(s.dvCount||0)>0,s=>`아이가 내 눈을 피해 방으로 들어갔다. 그날의 일이 가족에게 얼마나 큰 상처였는지 되새겼다. (멘탈 -3)`,{mental:-3}),
ES('angerclass',2,s=>civ(s)&&s.angerTx,s=>`분노 조절 상담에서 화가 치솟는 순간 숨을 고르는 법을 배웠다. 조금씩 달라지고 있다. (멘탈 +2, 일탈 지수 -3)`,{mental:2},s=>{s.delinq=Math.max(0,(s.delinq||0)-3)})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);

/* ---------- 대상 고르기: 누구를 때릴지·누구에게 손댈지 (직접 묘사 없이 결과 위주) ---------- */
const HITT={
 friend:{n:'친구·동급생',crime:.15,settle:.35,warn:'친구를 때리는 것은 폭행죄(학생이면 학교폭력)예요. 우정도 신뢰도 크게 잃어요.',fx:{social:-10,mental:-3}},
 stranger:{n:'낯선 사람',crime:.3,settle:.35,warn:'모르는 사람을 때리는 것도 폭행·상해죄예요. 합의와 처벌이 따를 수 있어요.',fx:{social:-2,mental:-2}},
 bully:{n:'나를 괴롭히던 사람',crime:.12,settle:.28,warn:'괴롭힘을 당했더라도 폭력은 법적 책임이 따라요. 신고와 상담이 더 안전한 길이에요.',fx:{mental:2}},
 boss:{n:'상사·직장 동료',crime:.4,settle:.4,warn:'직장 내 폭행은 해고와 형사처벌로 이어질 수 있어요.',fx:{social:-4,mental:-3},loseJob:true},
 teacher:{n:'선생님·교수님',crime:.3,settle:.4,warn:'교사·교수에 대한 폭행은 교권 침해로 무거운 징계와 처벌을 받아요.',fx:{social:-6,mental:-4},record:2},
 parent:{n:'부모님',crime:.35,settle:.2,warn:'가족에게 가한 폭력은 가정폭력으로 처벌될 수 있고, 가족과의 관계가 오래 얼어붙어요.',fx:{mental:-8,happy:-6,social:-4},rift:true}
};
function hitTarget(id,L){
  const T=HITT[id];if(!T)return;
  S.delinq=cl((S.delinq||0)+12);L('※ '+T.warn,'ev');
  const r=Math.random();let hit=false;
  if(r<T.crime){L(`${T.n}에게 크게 손을 댔고, 경찰이 출동했다. 피해자는 병원으로 옮겨졌다…`,'big');startCrime('assault');if(S.crime)S.crime.victim=id;hit=true}
  else if(r<T.crime+T.settle){const m=ri(80,200);S.money=Math.max(0,S.money-m);applyFx({mental:-5,happy:-3});S.record=(S.record||0)+(T.record||(['middle','high'].includes(S.stage)?1:0));S.hist.push(`${S.year} ${T.n} 폭행 사건으로 합의`);L(`${T.n} 폭행 사실이 알려져 합의를 봐야 했다. 합의금과 평판의 대가가 컸다. (멘탈 -5, 행복 -3, -${m}만원)`,'big');hit=true}
  else{applyFx({mental:-3});L(`${T.n}의 겁에 질린 표정이 오래 마음에 남았다. 아직 신고되지는 않았지만… (멘탈 -3)`,'ev')}
  applyFx(T.fx);
  if(hit&&!S.pending&&S.stage!=='prison'){S.hitId=id;S.pending='hitAfter'}   // 30-dark-moments.js: 때린 뒤의 선택
  if(T.loseJob&&S.stage==='job'&&S.job&&S.job.tier!=='정치'&&(hit||Math.random()<.5)){S.job=null;S.stage='hunt';S.stageT=0;S.hist.push(`${S.year} 직장 내 폭행으로 해고되었다`);L('이 일로 회사에서 해고되었다. (멘탈 -6)','big');applyFx({mental:-6})}
  if(T.record&&S.stage==='univ'){applyFx({grade:-6});L('학교에서 중징계를 받아 학업에도 큰 차질이 생겼다. (학업 -6)','ev')}
  if(T.rift){S.parentRift=(S.parentRift||0)+1;S.hist.push(`${S.year} 가족과 크게 틀어졌다`);L('가족은 충격과 실망에 말을 잃었다. 집 안의 공기가 얼어붙었다.','ev')}
}
/* 죽이기 대상별 여파 (직접 묘사 없이 관계의 상실만) */
const KILLT={stranger:'모르는 사람',bully:'나를 괴롭히던 사람',boss:'직장 사람',teacher:'선생님·교수님',friend:'친구',parent:'가족',partner:'연인·배우자'};
function murderTrace(id,L){
  const n=KILLT[id]||'누군가';
  L(`그 사람은 ${n}${batch(n)?'이었다':'였다'}. 되돌릴 수 없는 일이 남았다.`,'ev');
  if(id==='partner'){const was=S.married;S.married=false;S.partner=false;(S.kidsList||[]).forEach(k=>k.bond=Math.max(0,(k.bond||40)-40));S.hist.push(`${S.year} 가장 가까운 사람을 잃고 사건이 벌어졌다${was?'':''}`)}
  if(id==='parent'){S.parentRift=(S.parentRift||0)+3;(S.kidsList||[]).forEach(k=>k.bond=Math.max(0,(k.bond||40)-20))}
  if(id==='boss'&&S.job&&S.stage==='job'){S.job=null}
  if(id==='friend'){S.social=cl(S.social-20)}
}
const whoLock=(ok,why)=>()=>ok()?null:why;
DETAIL.hitwho={group:true,title:'👊 누구를 때릴까요? (폭력에는 큰 대가가 따라요)',opts:()=>[
 GOX('hit','🧑‍🤝‍🧑 친구·동급생','우정과 평판을 잃어요','friend'),
 GOX('hit','🚶 낯선 사람 (길거리 시비)','합의·처벌 위험','stranger'),
 GOX('hit','😡 나를 괴롭히던 사람','복수 · 그래도 법적 책임이 따라요','bully'),
 GOX('hit','💼 상사·직장 동료','해고·형사처벌 위험','boss',whoLock(()=>S.stage==='job'||S.stage==='biz','회사에 다닐 때만')),
 GOX('hit','🧑‍🏫 선생님·교수님','교권 침해 · 중징계','teacher',whoLock(()=>['middle','high','univ','grad'].includes(S.stage),'학교에 다닐 때만')),
 GOX('hit','👪 부모님·가족','가족과의 관계가 얼어붙어요','parent',whoLock(()=>S.stage!=='army','군대 안에서는 만날 수 없어요')),
 GOX('dvhome','💑 연인·배우자','가정폭력 · 접근금지·이혼·전과'),
 GOX('hit','🪖 선임·후임 (군대)','군 형사처벌·영창',null,whoLock(()=>S.stage==='army','군대에서만'))]};
DETAIL.killwho={group:true,title:'🔪 누구에게? (돌이킬 수 없는 일이에요)',opts:()=>Object.keys(KILLT).map(k=>GOX('murder',{stranger:'🚶 모르는 사람',bully:'😡 나를 괴롭히던 사람',boss:'💼 상사·직장 사람',teacher:'🧑‍🏫 선생님·교수님',friend:'🧑‍🤝‍🧑 친구',parent:'👪 가족',partner:'💑 연인·배우자'}[k],'체포·재판·수감으로 인생이 무너져요',k,
   k==='partner'?whoLock(()=>S.partner,'곁에 연인이 없어요'):k==='boss'?whoLock(()=>S.stage==='job'||S.stage==='biz','회사에 다닐 때만'):k==='teacher'?whoLock(()=>['middle','high','univ','grad'].includes(S.stage),'학교에 다닐 때만'):null))};
