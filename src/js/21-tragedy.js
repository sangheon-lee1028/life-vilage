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
  return '<button data-x="dvhome" class="qd">🏚️ 가정폭력</button><button data-g="dark2" class="qd">🌑 어두운 길</button><button data-x="selfend" class="qd">🕯️ 자살하기</button>';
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

