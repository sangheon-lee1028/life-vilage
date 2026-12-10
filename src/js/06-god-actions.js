/* ===== 신의 개입 ===== */
async function whisper(text){
  text=text.trim();if(!text||S.over)return;
  if(S.power<1)return toast('신력이 부족해요. 한 달 지켜보면 회복돼요.');
  const btn=$('send');btn.disabled=true;btn.textContent='듣는 중…';
  const r=await interpret(text);
  btn.disabled=false;btn.textContent=$('next3')?'속삭이기':'속삭이기 (신력 1)';
  if(r.action==='unknown'){S.speech='…? 방금 무슨 말이 들린 것 같은데, 잘 모르겠어.';toast('못 알아들었어요. 한 번에 하나씩! 예: 공부해 / 고백해 / 결혼해 / 창업해 / 죽어 (신력 소모 없음)');return render()}
  await issue(r,text,null);
}
/* 명령 실행. detail 은 세부 선택(어디로 여행·무슨 알바 등)의 id. 말로 한 명령은 글귀에서 세부를 찾는다. */
async function issue(r,text,detail){
  const bad=invalid(r.action);
  if(bad){S.speech=bad;toast('지금은 할 수 없어요: '+bad+' (신력 소모 없음)');return render()}
  if(S.power<1)return toast('신력이 부족해요. 한 달 지켜보면 회복돼요.');
  if(r.action==='die'&&!(await ask(`정말 ${S.name}의 인생을 끝낼까요?
(다음 달에 실행되며, 끝난 뒤에도 직전으로 되돌릴 수 있어요)`)))return;
  if(r.action==='murder'&&!(await ask(`정말 ${S.name}이(가) 돌이킬 수 없는 중범죄를 저지르게 할까요?
(체포·재판·수감으로 인생이 크게 무너집니다. 직전 달로 되돌릴 수는 있어요)`)))return;
  const CONFIRM={breakup:`정말 ${S.name}이(가) 연인과 헤어지게 할까요?
(행복과 멘탈이 크게 흔들려요. 직전 달로 되돌릴 수는 있어요)`,divorce:`정말 ${S.name}이(가) 결혼 생활을 정리하게 할까요?
(큰 상처와 비용이 따르고 아이가 있으면 유대에도 영향이 있어요. 직전 달로 되돌릴 수는 있어요)`,quit:`정말 ${S.name}이(가) 회사를 그만두게 할까요?
(월급이 끊겨요. 직전 달로 되돌릴 수는 있어요)`};
  CONFIRM.dvhome=`정말 ${S.name}이(가) 가족에게 폭력을 휘두르게 할까요?
(가정폭력은 범죄이고 피해자에게 오래 남는 상처를 줘요. 체포·접근금지·이혼·전과로 이어질 수 있어요. 직전 달로 되돌릴 수는 있어요.)
※ 피해를 겪고 있다면 1366(여성긴급전화) 또는 112로 도움을 구할 수 있어요.`;
  CONFIRM.selfend=`정말 ${S.name}이(가) 스스로 삶을 끝내게 할까요?
이야기 속에서는 되돌릴 수 있지만, 현실에서는 되돌릴 수 없어요.
※ 힘든 마음이 든다면 혼자 견디지 말고 자살예방 상담전화 109(24시간)로 연락해 주세요.`;
  CONFIRM.dui=`정말 ${S.name}이(가) 술을 마시고 운전대를 잡게 할까요?\n(자신과 남의 목숨을 위협하는 중대한 범죄예요. 사고·면허 취소·형사처벌이 따를 수 있어요. 직전 달로 되돌릴 수는 있어요.)`;
  CONFIRM.scam=`정말 ${S.name}이(가) 사기·보이스피싱에 가담하게 할까요?\n(피해자의 삶을 무너뜨리는 중대한 범죄예요. 체포·재판·수감으로 이어질 수 있어요. 직전 달로 되돌릴 수는 있어요.)`;
  CONFIRM.affair=`정말 ${S.name}이(가) 연인 몰래 다른 사람을 만나게 할까요?\n(들키면 파경·위자료·아이와의 유대 붕괴로 이어질 수 있어요. 직전 달로 되돌릴 수는 있어요.)`;
  if(r.action==='hit'&&detail==='parent'&&!(await ask(`정말 ${S.name}이(가) 가족에게 손을 대게 할까요?\n(가정폭력으로 처벌될 수 있고 가족과의 관계가 오래 얼어붙어요. 직전 달로 되돌릴 수는 있어요.)`)))return;
  if(r.action==='clergy'&&['found','corrupt'].includes(detail)&&!(await ask(`정말 ${S.name}이(가) 사이비 교단의 교주가 되게 할까요?
(신도와 그 가족의 삶을 무너뜨리는 일이 되기 쉽고 체포·재판·수감으로 이어질 수 있어요. 직전 달로 되돌릴 수는 있어요.)`)))return;
  if(r.action==='clergy'&&detail==='leave'&&!(await ask(`정말 ${S.name}이(가) 성직의 길을 내려놓게 할까요?
(쌓아 온 직위와 월급을 잃어요. 직전 달로 되돌릴 수는 있어요.)`)))return;
  if(r.action==='cultlead'&&detail==='dissolve'&&!(await ask(`정말 교단을 해산하고 자수할까요?
(재산을 내놓고 처벌을 받지만 더 큰 피해를 멈출 수 있어요. 직전 달로 되돌릴 수는 있어요.)`)))return;
  CONFIRM.bizclose=`정말 ${S.name}이(가) 가게 문을 닫게 할까요?
(설비·보증금 일부를 돌려받지만 사업을 접게 돼요. 직전 달로 되돌릴 수는 있어요)`;
  if(CONFIRM[r.action]&&!(await ask(CONFIRM[r.action])))return;
  if(r.action==='reform'&&detail==='surrender'&&!(await ask(`정말 ${S.name}이(가) 스스로 자수하게 할까요?
(처벌을 받지만 마음의 짐을 내려놓고 새 출발할 수 있어요. 직전 달로 되돌릴 수는 있어요)`)))return;
  S.cmdText=text;
  S.power--;S.cmds++;
  addLog(`🙏 "${text}"`,'god');
  const ok=Math.random()<obeyChance(r.action);
  if(ok){
    S.queued=r.action;S.trust=cl(S.trust+2);
    if(!detail)detail=detailFromText(r.action,text);
    S.nextDetail=detail?{a:r.action,id:detail}:null;
    if(r.action==='travel'){S.nextDest=detail&&DEST[detail]?detail:null;if(!S.nextDest)for(const k in DEST)if(DEST[k].kw&&DEST[k].kw.test(text))S.nextDest=k}
    if(r.action==='exercise'){S.nextSport=detail&&SPORTS[detail]?detail:null;if(!S.nextSport)for(const k in SPORTS)if(SPORTS[k].kw.test(text))S.nextSport=k}
    S.speech=r.obey_line||pick(SAY_OK[r.action]);
    addLog(`${eun(S.name)} 그 말을 따르기로 했다. → ${ACT[r.action].i} ${ACT[r.action].n}${detail?' · '+detailLabel(r.action,detail):''}`,'god');
  }else{
    S.trust=cl(S.trust-1);
    S.speech=r.refuse_line||pick(SAY_NO[r.action]);
    addLog(`${ga(S.name)} 못 들은 척했다…`,'god');
  }
  if(S.cmds>=3){S.mental=cl(S.mental-2);addLog(`${eun(S.name)} 자꾸 들리는 목소리에 지쳐간다. (멘탈 -2)`)}
  save();render();
}
const CLICK_FX={
  luck:()=>{const l=[
    ()=>{S.money+=100;return `길에서 오래된 용돈 봉투를 발견했다! (+100만원)`},
    ()=>{S.social=cl(S.social+8);S.happy=cl(S.happy+4);return `우연히 마음 맞는 새 친구를 만났다. (인맥 +8)`},
    ()=>{S.grade=cl(S.grade+6);return `좋은 선생님(교수님)의 눈에 띄어 특별 과외를 받았다. (학업 +6)`},
    ()=>{S.spec=cl(S.spec+6);return age()>=19?`우연히 인턴 제안을 받았다. (스펙 +6)`:`동네 대회에서 상을 받았다. (스펙 +6)`},
    ()=>{S.happy=cl(S.happy+8);return `복권 3등에 당첨! … 은 아니고 편의점 1+1 행사에 걸렸다. (행복 +8)`}];
    return pick(l)()},
  trial:()=>{
    if(S.mental>=40){const k=pick(['grade','spec','health']);S[k]=cl(S[k]+8);S.mental=cl(S.mental-8);S.happy=cl(S.happy-4);
      return `갑작스러운 시련이 닥쳤지만 ${ga(S.name)} 이를 악물고 이겨냈다. (${STAT.find(s=>s[0]===k)[1]} +8, 멘탈 -8)`}
    S.mental=cl(S.mental-12);S.happy=cl(S.happy-6);return `시련이 닥쳤고 ${ga(S.name)} 무너져 내렸다. (멘탈 -12, 행복 -6)`},
  inspire:()=>{S.inspired=true;if(!S.dream){S.dream=pick(DREAMS);S.hist.push(`${S.year} 꿈이 생겼다: ${S.dream}`)}
    return `${ga(S.name)} 문득 '${S.dream}' 이(가) 되고 싶다는 생각이 들었다. 다음 행동 효과 1.5배!`},
  cheer:()=>{S.cheered=true;S.smoke=Math.max(0,(S.smoke||0)-6);S.drink=Math.max(0,(S.drink||0)-6);S.delinq=Math.max(0,(S.delinq||0)-3);S.bulliedT=Math.max(0,(S.bulliedT||0)-1);S.mental=cl(S.mental+8);S.trust=cl(S.trust+2);S.happy=cl(S.happy+2);return `어디선가 따뜻한 기운이 느껴졌다. ${eun(S.name)} 괜히 힘이 났다. (멘탈 +8, 신뢰 +2)`}
};
function click(c){
  if(S.over)return;if(S.power<1)return toast('신력이 부족해요.');
  S.power--;V.fx=c;V.fxUntil=performance.now()+2200;const t=CLICK_FX[c]();addLog('✨ '+t,'god');save();render();
}

