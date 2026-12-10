/* ===== 어두운 길: 도박·중독 / 음주운전 / 바람피우기 / 사기·보이스피싱 가담 / 가출·잠적·은둔 =====
 * 21-tragedy.js 의 비극 칸에서 '🌑 어두운 길' 패널로 연다. 직접 묘사 없이 결과·여파 위주, 확인창과 도움 안내, 되돌리기.
 * 도박은 가상의 이야기일 뿐 실제 돈·베팅은 없다. 빚(S.debt) 시스템도 여기서 시작한다. 장면은 81-scenes-dark.js */
Object.assign(ACT,{
 gamble:{n:'도박',i:'🎰',fx:{}},dui:{n:'음주운전',i:'🚗',fx:{}},affair:{n:'바람피우기',i:'💔',fx:{}},scam:{n:'사기·보이스피싱 가담',i:'📞',fx:{}},vanish:{n:'가출·잠적·은둔',i:'🚪',fx:{}}
});
Object.assign(SAY_OK,{gamble:['한 판만… 딱 한 판만.'],dui:['괜찮아, 조금밖에 안 마셨어.'],affair:['…들키지만 않으면.'],scam:['돈이 급해서…'],vanish:['다 내려놓고 싶어.','아무도 나를 찾지 않았으면.']});
Object.assign(SAY_NO,{gamble:['도박은 안 돼. 그건 알아.'],dui:['술 마시고 운전은 절대 안 해.'],affair:['그 사람을 배신할 순 없어.'],scam:['그건 범죄잖아. 안 해.'],vanish:['도망친다고 달라지는 건 없어.','가족이 걱정할 거야.']});
Object.assign(NARR,{gamble:n=>`${ga(n)} 불 켜진 간판 아래로 발걸음을 옮겼다.`,dui:n=>`${ga(n)} 술기운이 도는데도 차 열쇠를 집어 들었다.`,affair:n=>`${ga(n)} 연인 몰래 다른 사람에게 마음을 열었다.`,scam:n=>`${ga(n)} 솔깃한 제안 앞에서 선을 넘으려 했다.`,vanish:n=>`${ga(n)} 모든 것에서 도망치고 싶어졌다.`});
KEY.unshift(['dui',/음주\s*운전|술\s*(을\s*)?(마시고|먹고)\s*운전/],['gamble',/도박|카지노|슬롯|베팅/],['affair',/바람\s*(을\s*)?(피|펴)|외도|불륜/],['scam',/보이스\s*피싱|사기\s*(를\s*)?(치|가담)|고수익\s*알바|전화\s*사기/],['vanish',/가출|잠적|은둔|히키코모리|방에\s*틀어박/]);

/* ---------- 빚 ---------- */
function addDebt(n){S.debt=(S.debt||0)+n}
function loseMoney(n){const pay=Math.min(S.money,n);S.money-=pay;if(n>pay)addDebt(n-pay)}
function debtUpkeep(){
  if(!(S.debt>0)||['army','prison'].includes(S.stage))return;
  S.debt=Math.round(S.debt*1.06);
  const pay=Math.min(S.money,Math.max(30,Math.round(S.debt*.25)),S.debt);S.money-=pay;S.debt-=pay;
  if(S.debt>0){S.mental=cl(S.mental-2);S.happy=cl(S.happy-1)}
  if(S.debt<=0){S.debt=0;addLog('💸 빚을 모두 갚았다. 오랜만에 숨통이 트였다.','ev')}
  if(S.debt>=800&&Math.random()<.25){addLog('독촉 전화가 쉴 새 없이 걸려 온다. 가족에게도 소문이 퍼졌다. (멘탈 -4, 인맥 -3)','ev');S.mental=cl(S.mental-4);S.social=cl(S.social-3)}
}
/* ---------- 선택창 ---------- */
CH.gambleHelp={title:'🎰 헤어나올 수 없다',text:s=>`돈과 시간을 쏟아붓고도 "한 번만 더"를 멈출 수 없다. 빚도 늘고 있다${s.debt?`(현재 빚 ${s.debt}만원)`:''}. ${eun(s.name)} 어떻게 할까?`,opts:()=>[
 {id:'family',label:'가족에게 모든 것을 털어놓는다',desc:'가족이 빚 일부를 도와줘요 · 관계는 흔들려요'},
 {id:'again',label:'한 번만 더 해 본다',desc:'큰돈을 노려요… 하지만 더 깊이 빠져요'}]};
APPLY.gambleHelp={
 family:()=>{const h=Math.min(S.debt||0,300);S.debt=Math.max(0,(S.debt||0)-h);S.addict=Math.max(0,(S.addict||0)-3);applyFx({mental:-4,social:-2});(S.kidsList||[]).forEach(k=>k.bond=Math.max(0,(k.bond||40)-6));S.hist.push(`${S.year} 가족에게 도박 사실을 털어놓았다`);return `가족에게 모든 것을 털어놓았다. 큰 실망과 눈물이 있었지만 빚 ${h}만원을 함께 막아 주었다. 다시는 같은 일을 반복하지 않겠다고 약속했다. (멘탈 -4, 인맥 -2, 빚 -${h}만원)`},
 again:()=>{S.addict=(S.addict||0)+2;const win=Math.random()<.25;if(win){S.money+=500;applyFx({happy:3});return '한 번만 더… 운 좋게 큰돈을 땄다. 하지만 이 달콤함이 더 깊은 늪이다. (+500만원)'}loseMoney(300);applyFx({mental:-6});return '한 번만 더… 결국 크게 잃었다. 손이 떨렸다. (멘탈 -6, -300만원)'}
};
CH.affair={title:'💔 숨겨진 마음',text:s=>`${s.married?'배우자':'연인'}를 두고 다른 사람과 가까워졌다. 마음 한쪽이 무겁다. ${eun(s.name)} 어떻게 할까?`,opts:()=>[
 {id:'confess',label:'솔직히 털어놓고 용서를 구한다',desc:'상대가 용서할지는 알 수 없어요 · 가장 책임 있는 길'},
 {id:'end',label:'그 사람과의 관계를 정리하고 비밀로 한다',desc:'들키지 않을 수도 있지만 죄책감이 남아요'},
 {id:'hide',label:'계속 숨긴다',desc:'들키면 모든 것을 잃을 수 있어요'}]};
APPLY.affair={
 confess:()=>{S.affairT=0;if(Math.random()<.4){applyFx({mental:-4,happy:-4});S.hist.push(`${S.year} 잘못을 고백하고 용서를 받았다`);return '모든 것을 고백했다. 긴 침묵 끝에 상대는 마지막 기회를 주었다. 신뢰는 쉽게 돌아오지 않겠지만 다시 시작해 보기로 했다. (멘탈 -4, 행복 -4)'}const was=S.married;S.married=false;S.partner=false;S.brkT=6;if(was)loseMoney(150);applyFx({mental:-8,happy:-10});(S.kidsList||[]).forEach(k=>k.bond=Math.max(0,(k.bond||40)-12));S.hist.push(`${S.year} 바람 사실이 알려져 ${was?'이혼':'이별'}`);return `모든 것을 고백했다. 상대는 눈물을 흘리며 ${was?'결혼 생활을 끝내자고 했다':'이별을 말했다'}. 자업자득이라는 말이 가슴에 박혔다. (멘탈 -8, 행복 -10${was?', 위자료 -150만원':''})`},
 end:()=>{S.affairT=0;applyFx({mental:-3});S.hist.push(`${S.year} 흔들렸던 마음을 접었다`);return '그 사람과의 관계를 정리했다. 아무 일도 없었던 듯 지내지만 가끔 죄책감이 목을 조른다. (멘탈 -3)'},
 hide:()=>{S.affairT=5;applyFx({mental:-2});return '계속 숨기기로 했다. 휴대폰 알림이 울릴 때마다 가슴이 철렁 내려앉는다. (멘탈 -2)'}
};
/* ---------- 패널 ---------- */
DETAIL.dark2={group:true,title:'🌑 어두운 길 (선택에는 큰 대가가 따라요)',opts:()=>[
 GOX('gamble','🎰 도박 — 가볍게 한 판','가상 이야기 · 빚·중독 위험 ↑','light'),GOX('gamble','🎰 도박 — 큰 판','큰돈 · 중독·빚 위험 ↑↑','big'),
 GOX('dui','🚗 음주운전','사고·면허 취소·처벌 위험'),GOX('affair','💔 바람피우기','들키면 파경·위자료'),
 GOX('scam','📞 사기·보이스피싱 가담','큰돈 · 체포·수감 위험 ↑↑'),
 GOX('clergy','🌑 사이비 교단 세우기 (교주 루트)','신도를 모아 교단을 세워요 · 큰 위험·큰 대가','found',()=>S.lead?'이미 교단이 있어요':(S.year-2000<20?'만 20세부터':(S.social<45?'사람을 끌어당기는 힘이 필요해요 (인맥 45)':null))),
 GOX('vanish','🏃 가출 (학생)','집을 떠나 방황해요','runaway',()=>age()>=20?'학생·청소년만 가출해요':null),
 GOX('vanish','👻 잠적 (직장·학교)','연락을 끊고 사라져요','disappear',()=>(S.stage==='job'||S.stage==='univ')?null:'직장·대학에 다닐 때만'),
 GOX('vanish','🕳️ 은둔','방에 틀어박혀 세상과 끊어요','hermit'),
 ...(S.hidT>0?[GOX('vanish','🏠 돌아가기','가족·사회로 돌아와요','return')]:[])]};

/* ---------- 실행 ---------- */
function darkAction(a,L,n){
  const id=S.lastDetailId;S.lastDetailId=null;
  const play=sc=>{V.act=sc;V.start=performance.now();V.until=V.start+SCENE_MS};
  if(typeof darkMomentStart==='function'&&darkMomentStart(a,id,L,n))return;   // 30-dark-moments.js: 방식을 한 번 더 묻는다
  if(a==='gamble'){
    const big=id==='big',stake=big?250:60,p=big?.38:.42;
    L('※ 도박은 중독과 빚, 가족의 해체로 이어질 수 있어요. 도박 문제로 힘들다면 한국도박문제예방치유원 상담전화(1336)에서 도움을 받을 수 있어요. (이 이야기에서는 가상의 도박만 다룹니다)','ev');
    S.addict=(S.addict||0)+(big?2:1);
    if(Math.random()<p){S.money+=stake*2;S.addict+=1;applyFx({happy:3});L(`🎰 운이 따라 ${stake*2}만원을 땄다. 짜릿했다… 그래서 더 위험하다. (+${stake*2}만원, 행복 +3)`,'big')}
    else{loseMoney(stake);applyFx({mental:-5,happy:-2});L(`🎰 순식간에 ${stake}만원이 사라졌다. 속이 쓰렸지만 "다음엔 딸 수 있다"는 생각이 떠나지 않는다. (-${stake}만원, 멘탈 -5)`,'big')}
    if((S.addict||0)>=4&&!S.gambling){S.gambling=true;S.pending='gambleHelp';S.hist.push(`${S.year} 도박에 빠졌다`)}
    play('gamble');
  }
  if(a==='dui'){
    L('※ 음주운전은 자신과 남의 목숨을 위협하는 중대한 범죄예요. 사고가 나지 않아도 처벌 대상이에요. 술을 마셨다면 대리운전이나 대중교통을 이용해 주세요.','ev');
    S.delinq=cl((S.delinq||0)+12);applyFx({health:-2});const r=Math.random();
    if(r<.3){S.license=false;if(S.car){S.car=false}L('🚔 도로 위에서 사고가 났다. 사이렌 소리와 함께 모든 것이 멈췄다… 상대방은 병원으로 옮겨졌다.','big');startCrime('dui')}
    else if(r<.65){S.license=false;loseMoney(300);S.felony=true;applyFx({mental:-8,happy:-5});S.hist.push(`${S.year} 음주운전 단속에 적발되어 면허가 취소되었다`);L('🚔 음주 단속에 적발되었다. 면허가 취소되고 벌금과 처분으로 큰 대가를 치렀다. (멘탈 -8, 행복 -5, -300만원, 면허 취소, 전과)','big')}
    else{applyFx({mental:-3});L('아무 일 없이 집에 도착했지만, 운전대를 잡던 손이 계속 떨렸다. 운이 좋았을 뿐이다. (멘탈 -3)','ev')}
    play('duiroad');
  }
  if(a==='affair'){
    S.affairT=5;S.affairN=(S.affairN||0)+1;applyFx({happy:2,mental:-4});S.hist.push(`${S.year} 연인 몰래 다른 사람을 만났다`);
    L(`💔 ${S.married?'배우자':'연인'} 몰래 다른 사람과 가까워졌다. 잠깐의 설렘 뒤에 곧 죄책감이 밀려왔다. (행복 +2, 멘탈 -4)`,'big');S.pending='affair';play('affair');
  }
  if(a==='scam'){
    L('※ 보이스피싱·사기 가담은 피해자의 삶을 무너뜨리는 중대한 범죄예요. "고수익 알바" 제안이 범죄 가담일 수 있어요. 의심되면 경찰(112)이나 금융감독원(1332)에 문의하세요.','ev');
    S.delinq=cl((S.delinq||0)+25);S.scamN=(S.scamN||0)+1;const r=Math.random();
    if(r<.55+.1*(S.scamN-1)){L('🚔 어느 날 경찰이 찾아왔다. 몇 번의 "알바"가 수많은 사람들의 삶을 흔들었다는 사실이 선명해졌다…','big');startCrime('fraud')}
    else{const g=ri(300,600);S.money+=g;applyFx({mental:-8,happy:-3});L(`큰돈이 손에 들어왔지만 마음은 조금도 편하지 않았다. 경찰차만 봐도 가슴이 철렁 내려앉는다. (+${g}만원, 멘탈 -8, 행복 -3)`,'big')}
    play('scamcall');
  }
  if(a==='vanish'){
    if(id==='return'){S.hidT=0;S.hidKind=null;applyFx({mental:4,social:2});L('🏠 용기를 내 다시 돌아왔다. 처음 마주한 가족의 눈에는 걱정과 안도가 섞여 있었다. (멘탈 +4, 인맥 +2)','big');play('heartfelt');S.hist.push(`${S.year} 다시 돌아왔다`);return}
    if(S.hidT>0){L('이미 숨어 지내는 중이다. (돌아가기를 고를 수 있어요)','');return}
    const kind=id||'hermit';S.hidT=5;S.hidKind=kind;applyFx({mental:-3,social:-4});
    L({runaway:'🚪 집을 뛰쳐나왔다. 밤거리를 헤매다 낯선 역 대합실에 앉았다. 막막함과 자유가 뒤섞였다.',disappear:'📵 연락을 끊고 사라졌다. 울리는 전화를 끝까지 받지 않았다.',hermit:'🕳️ 커튼을 치고 방 안에 틀어박혔다. 바깥세상과 연결된 건 휴대폰 불빛뿐이다.'}[kind]+' (멘탈 -3, 인맥 -4)','big');
    S.hist.push(`${S.year} ${{runaway:'가출',disappear:'잠적',hermit:'은둔'}[kind]}했다`);play(kind==='hermit'?'hermit':'runaway');
  }
}
/* tick: 가출·잠적·은둔 진행, 바람 발각, 도박 충동 */
function darkUpkeep(){
  if(S.hidT>0){
    S.hidT--;applyFx({health:-1});S.mental=cl(S.mental-2);S.social=cl(S.social-3);
    if(S.hidKind==='disappear'&&S.hidT===3&&S.stage==='job'&&S.job&&S.job.tier!=='정치'){addLog('무단결근이 이어져 결국 회사에서 해고되었다. (멘탈 -6)','big');S.job=null;S.stage='hunt';S.stageT=0;S.mental=cl(S.mental-6);S.hist.push(`${S.year} 잠적으로 해고되었다`)}
    if(S.hidKind==='runaway'&&['middle','high'].includes(S.stage))S.grade=cl(S.grade-3);
    if(S.hidT===0){S.hidKind=null;addLog('누군가 문을 두드렸다. 가족과 친구가 오랜 시간 곁을 맴돌며 기다려 주었다는 걸 알게 됐다. 조심스레 일상으로 돌아가기로 했다. (멘탈 +4)','big');S.mental=cl(S.mental+4)}
  }
  if(S.affairT>0){
    S.affairT--;
    if(S.partner&&Math.random()<.38){const was=S.married;S.married=false;S.partner=false;S.brkT=6;S.affairT=0;if(was)loseMoney(200);applyFx({mental:-8,happy:-10,social:-5});(S.kidsList||[]).forEach(k=>k.bond=Math.max(0,(k.bond||40)-18));S.hist.push(`${S.year} 바람이 들통나 ${was?'이혼':'이별'}`);addLog(`💥 숨겨 둔 사실이 들통났다. ${was?'배우자는 짐을 싸서 집을 나갔다':'연인은 말없이 돌아섰다'}. 모든 것이 와르르 무너졌다. (멘탈 -8, 행복 -10, 인맥 -5${was?', 위자료 -200만원':''})`,'big')}
  }
  if(S.gambling&&!['army','prison'].includes(S.stage)&&Math.random()<.4){const l=ri(60,220);loseMoney(l);S.mental=cl(S.mental-3);addLog(`참지 못하고 또 도박을 하고 말았다. 후회가 밀려온다. (-${l}만원, 멘탈 -3)`,'ev')}
}
EVENTS.push(
ES('sad',3,s=>civ(s)&&s.gambling,s=>`통장 잔액을 확인하고 한참을 멍하니 있었다. 이 길에서 벗어나야 한다. (멘탈 -4)`,{mental:-4}),
ES('tuition',2,s=>civ(s)&&(s.debt||0)>0,s=>`빚 독촉 문자가 또 왔다. 숨이 막혀 왔다. (멘탈 -3)`,{mental:-3}),
ES('counseling',2,s=>civ(s)&&(s.addict||0)===0&&s.hist&&s.hist.some(h=>h.includes('도박 중독 상담')),s=>`중독 상담 모임에서 같은 아픔을 겪은 사람들을 만났다. 혼자가 아니라는 사실이 큰 힘이 된다. (멘탈 +3, 인맥 +2)`,{mental:3,social:2}),
ES('sad',3,s=>civ(s)&&(s.affairN||0)>0&&s.partner,s=>`연인의 환한 웃음을 볼 때마다 숨긴 일이 마음을 찌른다. (멘탈 -3)`,{mental:-3}),
ES('sad',2,s=>civ(s)&&!s.license&&s.hist&&s.hist.some(h=>h.includes('음주운전')),s=>`면허가 없어 불편한 날이면 그날의 선택이 떠오른다. 다시는 같은 일을 하지 않겠다고 다짐한다. (멘탈 -2)`,{mental:-2}),
ES('sad',3,s=>civ(s)&&(s.scamN||0)>0&&!s.felony,s=>`경찰차 사이렌 소리만 들어도 가슴이 철렁 내려앉는다. 언제까지 숨어야 할까. (멘탈 -4)`,{mental:-4}),
ES('hermit',2,s=>civ(s)&&s.hidT>0,s=>`밤낮이 뒤바뀐 채 방 안에서 지냈다. 문 앞에 놓인 음식이 식어 가는 소리가 들렸다. (멘탈 -3, 체력 -2)`,{mental:-3,health:-2})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
