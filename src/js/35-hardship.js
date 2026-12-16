/* ===== 비극·역경: 평범하게 살아도 힘든 일이 닥친다 =====
 * 가족의 별세와 장례, 교통사고, 큰 사고(참사) 소식, 집안·학교·직장·연애의 시련.
 * 직접적인 묘사는 피하고 장면과 여파로만 전한다. 마음이 힘들면 혼자 참지 말고 도움을 구하자는 안내를 곁들인다. */
const hd=(s,k)=>((s.flags=s.flags||{}),s.flags[k]);
const hdSet=(s,k,v)=>{(s.flags=s.flags||{})[k]=v===undefined?1:v};
const livingS=s=>civ(s)&&!['prison'].includes(s.stage);
/* ---------- 매달 자연스럽게 닥치는 큰 일 ---------- */
function hardshipUpkeep(){
  if(!S||S.over||S.pending||!livingS(S))return;
  // 슬픔: 장례 뒤 몇 달 동안 마음이 가라앉는다
  if(S.grief>0){S.grief--;applyFx({mental:-2,happy:-1});if(S.grief===0)addLog('🕯️ 시간이 조금씩 흘러 슬픔이 가라앉기 시작했다. 아주 사라진 건 아니지만 숨 쉬기가 한결 나아졌다. (멘탈 +4)','ev'),applyFx({mental:4})}
  // 다친 몸: 회복 기간
  if(S.hurtT>0){S.hurtT--;applyFx({health:-2,grade:-1});if(S.hurtT===0)addLog('🩹 오랜 치료와 재활 끝에 일상으로 돌아왔다. 걷는 길이 새삼 고마웠다. (체력 +8)','ev'),applyFx({health:8})}
  if(S.grief>0&&!S.pending&&Math.random()<.5){S.pending='hd_comfort';addLog('🕯️ 문득 가슴이 먹먹해졌다. 누군가에게 기대고 싶은 마음이 든다.','ev');return}
  const age=S.year-2000,r=Math.random(),poor=S.family==='poor'?1.5:1;
  // 조부모 별세
  if(!hd(S,'gpLoss')&&age>=14&&r<.0045*poor){hdSet(S,'gpLoss');return funeralStart('grand')}
  // 부모 별세
  if(!hd(S,'parentLoss')&&age>=17&&Math.random()<.0055*poor){hdSet(S,'parentLoss');return funeralStart('parent')}
  const r2=Math.random();
  // 교통사고
  if(r2<.0075&&!['army'].includes(S.stage)){return accidentStart()}
  // 큰 사고(참사) 소식
  if(Math.random()<.006)return disasterStart();
}
/* ---------- 장례 ---------- */
function funeralStart(kind){
  S.fkind=kind;S.pending='hd_funeral';playD('funeral');
  const who=kind==='parent'?(Math.random()<.5?'아버지':'어머니'):(Math.random()<.5?'할머니':'할아버지');S.fwho=who;
  const msg=kind==='parent'?`📞 새벽에 걸려 온 전화 한 통. ${who}가 갑자기 세상을 떠났다는 소식이었다. 머릿속이 하얗게 비었다.`:`📞 ${who}가 오랜 투병 끝에 세상을 떠나셨다는 연락이 왔다. 마지막 인사를 하러 서둘러 장례식장으로 향했다.`;
  addLog(msg,'big');
  if(kind==='parent'){S.mental=cl(S.mental-14);S.happy=cl(S.happy-12);S.hist.push(`${S.year} ${who}를 떠나보냈다`)}
  else{S.mental=cl(S.mental-7);S.happy=cl(S.happy-6);S.hist.push(`${S.year} ${who}를 떠나보냈다`)}
  addLog('※ 큰 상실 앞에서는 혼자 견디려 하지 말고 가족·친구에게 기대 보세요. 힘든 마음이 오래가면 자살예방 상담전화 109(24시간)에서 도움을 받을 수 있어요.','ev');
}
CH.hd_funeral={title:'🕯️ 장례식장',text:s=>`${s.fwho||'소중한 분'}의 영정 앞에 섰다. 조문객들이 오가는 가운데 주인공은 어떻게 이 시간을 보낼까?`,opts:[
 {id:'stay',label:'🕯️ 빈소를 지키며 상주 역할을 다한다',desc:'몸은 지치지만 끝까지 곁을 지켜요 · 인맥 ↑ · 유대 ↑'},
 {id:'cry',label:'😢 가족과 함께 울며 서로를 안아 준다',desc:'슬픔을 나눠요 · 멘탈 조금 회복'},
 {id:'avoid',label:'🚪 현실을 받아들이지 못하고 자리를 피한다',desc:'혼자 밖에서 서성여요 · 멘탈 ↓↓ · 훗날 후회'}]};
APPLY.hd_funeral={
 stay:()=>{const big=S.fkind==='parent';applyFx({health:-5,social:3,mental:big?-4:-2});S.grief=big?7:3;(S.kidsList||[]).length||0;playD('funeral');return `🕯️ 사흘 내내 조문객을 맞고 절을 올렸다. 마지막 날 발인 때 영정 사진이 흐려 보였다. 힘들었지만 마지막까지 곁을 지켰다는 사실이 조금은 위로가 되었다. (체력 -5, 인맥 +3${big?', 멘탈 -4':''})`},
 cry:()=>{const big=S.fkind==='parent';applyFx({mental:big?-1:1,happy:-3,social:1});S.grief=big?6:2;playD('funeral');return `😢 육개장을 앞에 두고도 숟가락이 떠지지 않았다. 가족과 말없이 부둥켜안고 울다 보니 조금은 숨이 쉬어졌다. 서로가 서로의 기둥이 되어 준 밤이었다. (행복 -3, 인맥 +1)`},
 avoid:()=>{const big=S.fkind==='parent';applyFx({mental:big?-12:-8,social:-3,happy:-4});S.grief=big?9:4;hdSet(S,'funeralRegret');playD('funeral');return `🚪 빈소 안은 숨이 막혀 밖으로 나왔다. 주차장 구석에서 한참을 서 있다 돌아가 보니 사람들이 걱정 어린 눈으로 쳐다보았다. 나중에 이 순간이 두고두고 마음에 남을 것 같다. (멘탈 ${big?-12:-8}, 인맥 -3)`}
};
/* ---------- 교통사고 ---------- */
function accidentStart(){
  const r=Math.random(),winter=S.season===3,kinds=winter?['눈길에 미끄러진 차가 인도로 올라와 부딪혔다','빙판길에서 넘어지는 사이 차가 스쳐 지나갔다']:['횡단보도를 건너는 중 우회전하던 차와 부딪혔다','골목에서 튀어나온 오토바이와 부딪혔다','버스가 급정거하면서 크게 넘어졌다'];
  const how=pick(kinds);S.acc=r<.62?'minor':r<.93?'serious':'critical';playD('accident');
  if(S.acc==='minor'){applyFx({health:-9,money:-40,mental:-3});S.hurtT=1;addLog(`🚑 ${how}. 구급차에 실려 갔지만 큰 부상은 아니었다. 병원에서 검사받고 며칠 쉬었다. (체력 -9, 멘탈 -3, -40만원)`,'big');S.hist.push(`${S.year} 교통사고를 당했다 (경상)`)}
  else if(S.acc==='serious'){applyFx({health:-22,money:-150,mental:-8,grade:-4});S.hurtT=3;S.pending='hd_rehab';addLog(`🚑 ${how}. 골절로 입원해 수술을 받았다. 병실 천장을 올려다보며 일상이 얼마나 소중했는지 생각했다. (체력 -22, 멘탈 -8, 학업 -4, -150만원)`,'big');S.hist.push(`${S.year} 교통사고로 입원했다`)}
  else{applyFx({health:-34,money:-300,mental:-14,happy:-8});S.hurtT=5;S.pending='hd_rehab';addLog(`🚑 ${how}. 크게 다쳐 중환자실에서 눈을 떴다. 가족이 침대 곁에서 밤을 지새운 흔적이 보였다. 긴 치료와 재활이 이어진다. (체력 -34, 멘탈 -14, 행복 -8, -300만원)`,'big');S.hist.push(`${S.year} 큰 교통사고로 오랜 치료를 받았다`)}
  addLog('※ 도로에서는 신호와 주변을 한 번 더 살피고, 안전벨트와 안전모를 꼭 착용해 주세요.','ev');
}
CH.hd_rehab={title:'🩹 재활',text:s=>'병상에서 긴 회복이 시작됐다. 마음가짐에 따라 회복도 달라진다.',opts:[
 {id:'hard',label:'💪 이를 악물고 재활 치료에 매달린다',desc:'회복이 빨라요 · 체력 ↑ · 멘탈 ↓'},
 {id:'family',label:'👨‍👩‍👧 가족의 도움을 받으며 천천히 낫는다',desc:'마음이 안정돼요 · 유대 ↑'},
 {id:'rush',label:'🏃 일상으로 서둘러 복귀한다',desc:'회복이 더뎌져요 · 학업·돈은 지켜요'}]};
APPLY.hd_rehab={
 hard:()=>{S.hurtT=Math.max(1,(S.hurtT||2)-1);applyFx({health:4,mental:-3});playD('hospital');return '💪 매일 아침 보조기구를 잡고 한 걸음씩 걸었다. 땀범벅이 되는 날이 이어졌지만 의사 선생님이 "회복이 빨라요."라고 말해 주었다. (체력 +4, 멘탈 -3)'},
 family:()=>{applyFx({mental:5,happy:3});(S.kidsList||[]).forEach(k=>k.bond=cl((k.bond||40)+3));playD('hospital_ward');return '👨‍👩‍👧 가족이 번갈아 병실을 찾아와 이야기를 나눴다. 뜻밖에 서로의 안부가 오가는 시간이 되었다. (멘탈 +5, 행복 +3)'},
 rush:()=>{S.hurtT=(S.hurtT||2)+1;applyFx({grade:2,money:25,health:-3});playD('hospital');return '🏃 목발을 짚고 서둘러 일상으로 돌아왔다. 학업과 일은 이어 갔지만 다리가 계속 욱신거렸다. (학업 +2, +25만원, 체력 -3)'}
};
/* ---------- 큰 사고(참사) 소식 ---------- */
function disasterStart(){
  const kinds=['대형 화재','건물 붕괴 사고','열차 탈선 사고','대형 선박 사고','다중 추돌 사고'];S.dk=pick(kinds);S.pending='hd_mourn';playD('phone');
  addLog(`📺 속보가 이어졌다. ${S.dk}로 많은 사람이 목숨을 잃었다는 소식이었다. 온 나라가 충격과 슬픔에 잠겼다.`,'big');
  if(Math.random()<.22){hdSet(S,'knowVictim');applyFx({mental:-12,happy:-10,social:-2});addLog('📱 단체 대화방에 아는 사람이 사고에 휘말렸다는 소식이 올라왔다. 숨이 멎는 것 같았다. (멘탈 -12, 행복 -10)','big')}
  else{applyFx({mental:-5,happy:-4})}
  S.hist.push(`${S.year} 큰 사고 소식에 가슴이 먹먹했다`);
}
CH.hd_mourn={title:'🕯️ 큰 사고 소식',text:s=>`${s.dk||'큰 사고'}의 슬픔이 일상까지 번졌다. 이 마음을 어떻게 다룰까?`,opts:[
 {id:'flower',label:'🌼 추모 공간을 찾아 국화를 놓는다',desc:'마음을 보태요 · 멘탈 조금 회복 · 인맥 ↑'},
 {id:'donate',label:'💌 기부로 마음을 보탠다',desc:'-10만원 · 행복 조금 ↑'},
 {id:'off',label:'📵 뉴스를 끄고 평소처럼 지내려 한다',desc:'일상을 지켜요 · 마음은 무거워요'}]};
APPLY.hd_mourn={
 flower:()=>{applyFx({mental:3,social:2});playD('memorial');return '🌼 퇴근길에 합동 분향소를 찾았다. 줄을 선 사람들 모두 말이 없었다. 국화 한 송이를 놓고 고개를 숙이자 눈물이 났다. 모르는 사람들과 같은 마음이라는 게 이상하게 위로가 되었다. (멘탈 +3, 인맥 +2)'},
 donate:()=>{S.money=Math.max(0,S.money-10);applyFx({happy:2,mental:1});playD('phone');return '💌 작은 금액이지만 모금에 마음을 보탰다. 화면 속 숫자가 올라가는 걸 보며 조금은 숨이 쉬어졌다. (행복 +2, 멘탈 +1, -10만원)'},
 off:()=>{applyFx({mental:-1});playD('home');return '📵 휴대폰을 엎어 두고 평소처럼 지내려 애썼다. 하지만 문득문득 뉴스 속 얼굴들이 떠올라 한동안 마음이 가라앉았다. (멘탈 -1)'}
};
/* ---------- 집안·학교·직장·연애의 시련 ---------- */
const crash=s=>s.family!=='rich'&&!hd(s,'bankrupt');
EVENTS.push(
 ES('sad',2.2,s=>livingS(s)&&ag(s)>=14&&ag(s)<=22&&crash(s),s=>'식탁 위에 압류 딱지 같은 서류가 놓여 있었다. 부모님의 장사가 크게 어려워졌다는 걸 그제야 알았다. (멘탈 -6, 행복 -5, -20만원)',{mental:-6,happy:-5,money:-20},s=>{hdSet(s,'bankrupt');s.pending='hd_debt'}),
 ES('quarrel',2,s=>livingS(s)&&ag(s)>=13&&ag(s)<=21,s=>'안방에서 새어 나오는 부모님의 말다툼 소리에 이어폰을 꽂고 이불을 뒤집어썼다. 집이 이렇게 차갑게 느껴진 적은 처음이다. (멘탈 -5, 행복 -4)',{mental:-5,happy:-4}),
 ES('hospital',1.6,s=>livingS(s)&&ag(s)>=15,s=>'어머니가 쓰러져 병원에 실려 갔다. 검사를 기다리는 복도에서 시간이 멈춘 것 같았다. 다행히 큰 병은 아니었지만 병원비가 만만치 않았다. (멘탈 -6, -60만원)',{mental:-6,money:-60}),
 ES('sad',1.8,s=>livingS(s)&&ag(s)>=13&&ag(s)<=18,s=>'갑작스러운 이사로 전학을 가게 됐다. 정든 친구들과 인사도 제대로 못 했다. 새 교실이 낯설고 시끄럽다. (인맥 -12, 멘탈 -5)',{social:-12,mental:-5}),
 ES('exam',2.4,s=>livingS(s)&&ag(s)>=13&&ag(s)<=19,s=>'밤새 준비한 시험이 믿을 수 없을 만큼 엉망이었다. 성적표를 받아 든 손이 떨렸다. "내가 이것밖에 안 되나" 싶었다. (학업 -6, 멘탈 -6)',{grade:-6,mental:-6}),
 ES('sad',2.2,s=>livingS(s)&&ag(s)>=13&&ag(s)<=22&&s.social>=30,s=>'가장 믿었던 친구가 내 비밀을 다른 아이들에게 말하고 다녔다. 복도를 지날 때마다 시선이 따갑다. (인맥 -10, 멘탈 -7)',{social:-10,mental:-7}),
 ES('sad',1.6,s=>livingS(s)&&ag(s)>=13&&ag(s)<=20,s=>'오래 붙어 다니던 단짝 친구가 어느 날부터 말을 걸어도 대답이 짧아졌다. 이유도 모르는 채로 멀어졌다. (행복 -6, 멘탈 -3)',{happy:-6,mental:-3}),
 ES('phone',1.4,s=>livingS(s)&&ag(s)>=13&&ag(s)<=20&&s.family==='poor',s=>'수학여행 비용을 내지 못해 담임 선생님이 조용히 불렀다. 얼굴이 화끈거려 고개를 들 수 없었다. (멘탈 -6)',{mental:-6}),
 ES('hospital',2.2,s=>livingS(s)&&s.health<=75,s=>'독감인 줄 알았는데 폐렴으로 번져 며칠을 입원했다. 링거 줄을 따라 천장 무늬를 세는 날이 이어졌다. (체력 -12, 학업 -3, -40만원)',{health:-12,grade:-3,money:-40}),
 ES('hospital',1.8,s=>livingS(s)&&s.stage!=='army',s=>'계단에서 발을 헛디뎌 발목이 부러졌다. 목발을 짚고 다니는 한 달이 이렇게 불편할 줄 몰랐다. (체력 -10, -30만원)',{health:-10,money:-30},s=>{s.hurtT=Math.max(s.hurtT||0,1)}),
 /* ---- 멀쩡하다가 갑자기 걸리는 병 ---- */
 ES('ill_appendix',1.5,s=>livingS(s)&&s.stage!=='army'&&s.stage!=='prison',s=>'점심 무렵부터 오른쪽 아랫배가 쑤시더니 식은땀이 흘렀다. 응급실에서 급성 맹장염이라며 바로 수술에 들어갔다. 마취에서 깨어나니 배에 작은 흉터가 생겨 있었다. (체력 -14, 수술비 -80만원)',{health:-14,money:-80,mental:-2},s=>{s.hurtT=Math.max(s.hurtT||0,2)}),
 ES('ill_pox',1.6,s=>livingS(s)&&ag(s)>=13&&ag(s)<=19&&s.stage!=='army',s=>'열이 오르고 온몸에 물집이 번졌다. 병원에서 "수두네요" 한마디에 일주일 격리가 시작됐다. 가렵다고 긁으면 흉터가 남는다는 말에 두 손을 꼭 쥐고 잤다. (체력 -8, 학업 -4, 인맥 -2)',{health:-8,grade:-4,social:-2,money:-8}),
 ES('ill_flu',2,s=>livingS(s)&&s.stage!=='army',s=>'목이 칼로 긁는 것처럼 아프고 열이 39도까지 올랐다. 독감 확진을 받고 해열제와 수액으로 사흘을 버텼다. (체력 -9, 학업 -2, -15만원)',{health:-9,grade:-2,money:-15}),
 ES('ill_gastro',1.7,s=>livingS(s)&&s.stage!=='army'&&!['middle','high'].includes(s.stage),s=>'회식에서 먹은 음식이 문제였는지 밤새 토하고 설사를 했다. 급성 장염으로 응급실에서 수액을 맞았다. (체력 -8, 행복 -3, -12만원)',{health:-8,happy:-3,money:-12}),
 ES('ill_allergy',1.2,s=>livingS(s)&&s.stage!=='army',s=>'땅콩이 들어간 음식을 먹자 입술이 붓고 숨이 가빠졌다. 구급차가 오기까지의 몇 분이 몇 시간처럼 길었다. 알레르기 반응이었다. (체력 -10, 멘탈 -5, -30만원)',{health:-10,mental:-5,money:-30}),
 ES('ill_faint',1.4,s=>livingS(s)&&ag(s)>=15,s=>'갑자기 눈앞이 핑 돌며 쓰러졌다. 눈을 뜨니 병원 천장이었다. 과로와 빈혈이 겹쳤다며 의사가 쉬라고 했다. (체력 -8, 멘탈 -3, -20만원)',{health:-8,mental:-3,money:-20}),
 ES('ill_ear',1.3,s=>livingS(s)&&s.stage!=='army',s=>'한쪽 귀가 먹먹하고 어지럼증이 며칠째 이어졌다. 이석증이라는 진단과 함께 머리를 이리저리 돌리는 치료를 받았다. (체력 -5, 학업 -2, -10만원)',{health:-5,grade:-2,money:-10}),
 ES('ill_chest',1.2,s=>livingS(s)&&ag(s)>=18&&!['middle','high'].includes(s.stage),s=>'야근하던 밤 가슴이 조여 오고 왼팔이 저렸다. 검사 결과 심장이 아니라 극심한 스트레스성 증상이었다. 그래도 한동안 심장에 손을 얹고 잠들었다. (체력 -6, 멘탈 -6, -25만원)',{health:-6,mental:-6,money:-25}),
 ES('ill_dental',1.3,s=>livingS(s)&&s.stage!=='army'&&s.stage!=='prison',s=>'어금니가 욱신거려 밤새 잠을 못 자고 치과를 찾았다. 사랑니가 염증을 일으켜 발치하고 뺨이 퉁퉁 부은 채 죽만 먹었다. (체력 -4, 행복 -3, -20만원)',{health:-4,happy:-3,money:-20}),
 ES('ill_eye',1.1,s=>livingS(s)&&ag(s)>=14,s=>'아침에 일어나니 오른쪽 눈이 빨갛게 부어올라 떠지지 않았다. 안과에서 결막염이라며 안약을 처방받았다. 학교와 직장에서는 한동안 눈을 피하는 사람이 늘었다. (인맥 -2, 체력 -3, -5만원)',{social:-2,health:-3,money:-5}),
 ES('ill_checkup',1.0,s=>livingS(s)&&ag(s)>=22&&s.health<=70,s=>'건강검진에서 "재검사가 필요합니다"라는 연락이 왔다. 며칠을 불안 속에 보내다 결과가 양성 종양이라는 말에 겨우 숨을 돌렸다. 앞으로는 정기 검진을 받아야 한다. (멘탈 -6, 체력 -4, -40만원)',{mental:-6,health:-4,money:-40}),
 ES('sad',2,s=>livingS(s)&&s.mental<=55,s=>'며칠째 잠을 설쳤다. 눈을 감아도 머릿속이 시끄럽다. 낮에는 하루 종일 멍했다. (멘탈 -5, 체력 -3)',{mental:-5,health:-3}),
 ES('tuition',2,s=>livingS(s)&&s.home&&s.home!=='parents'&&!s.married,s=>'집주인이 월세를 올리겠다고 통보했다. 계산기를 두드리다 한숨이 나왔다. (-40만원, 멘탈 -5)',{money:-40,mental:-5}),
 ES('phone',1.6,s=>livingS(s)&&ag(s)>=19&&s.money>=60,s=>'노트북이 갑자기 켜지지 않았다. 수리 견적을 듣고 입이 떡 벌어졌다. 중요한 자료가 사라진 것 같아 머리가 하얘졌다. (-60만원, 멘탈 -5)',{money:-60,mental:-5}),
 ES('typhoon',1.2,s=>livingS(s)&&s.season===1,s=>'장마철 폭우로 집에 물이 들어찼다. 젖은 이불과 책을 마당에 널며 밤을 새웠다. (-50만원, 멘탈 -6)',{money:-50,mental:-6}),
 ES('sad',1.8,s=>livingS(s)&&ag(s)>=22&&(s.stage==='hunt'||s.stage==='gap'||s.stage==='univ'),s=>'이번에도 서류에서 떨어졌다. 열 번째 불합격 메일. 이 길이 맞는지 모르겠다. (멘탈 -8, 행복 -5)',{mental:-8,happy:-5}),
 ES('overtime',2.2,s=>livingS(s)&&s.stage==='job',s=>'팀장이 모두가 보는 앞에서 보고서를 던지듯 돌려줬다. 하루 종일 얼굴이 달아올랐다. 퇴근길에 눈물이 났다. (멘탈 -9, 행복 -6)',{mental:-9,happy:-6}),
 ES('overtime',2.4,s=>livingS(s)&&s.stage==='job',s=>'프로젝트 마감 주간이라 연속 야근. 집에 와서 씻을 힘도 없이 쓰러졌다. (체력 -8, 멘탈 -10)',{health:-8,mental:-10}),
 ES('phone',1.6,s=>livingS(s)&&s.stage==='job'&&s.money>=0,s=>'회사 사정이 어렵다며 구조조정 소문이 돌았다. 점심시간 식당이 유난히 조용했다. (멘탈 -6, 행복 -4)',{mental:-6,happy:-4},s=>{if(Math.random()<.35)s.pending='hd_layoff'}),
 ES('phone',1.6,s=>livingS(s)&&ag(s)>=17&&s.stage!=='job'&&s.stage!=='army',s=>'알바비가 석 달째 들어오지 않았다. 사장님은 연락을 피했다. (-60만원, 멘탈 -5)',{money:-60,mental:-5}),
 ES('breakup',2.4,s=>livingS(s)&&s.partner&&!s.married&&ag(s)>=17,s=>'연락이 뜸해지더니 어느 날 "우리 여기까지 하자"는 메시지가 왔다. 읽고 또 읽어도 믿기지 않았다. (행복 -12, 멘탈 -10)',{happy:-12,mental:-10},s=>{s.partner=false;s.brkT=4;s.hist.push(`${s.year} 연인에게 이별 통보를 받았다`)}),
 ES('couplefight',2,s=>livingS(s)&&s.partner&&ag(s)>=16,s=>'사소한 말다툼이 크게 번져 한참 서로 말을 하지 않았다. 마음이 자꾸 가시처럼 걸린다. (행복 -6, 멘탈 -4)',{happy:-6,mental:-4}),
 ES('sad',1.4,s=>livingS(s)&&s.pet,s=>'반려동물이 시름시름 앓더니 끝내 무지개다리를 건넜다. 빈 밥그릇이 한참 그대로였다. (멘탈 -12, 행복 -10)',{mental:-12,happy:-10},s=>{if(s.pet)s.hist.push(`${s.year} 반려동물을 떠나보냈다`);s.pet=null}),
 ES('barracks',2,s=>s.stage==='army',s=>'훈련 중 무릎을 다쳐 며칠 의무대에 누워 있었다. 동기들의 걱정이 고맙고 미안했다. (체력 -8, 멘탈 -3)',{health:-8,mental:-3}),
 ES('phone',1.6,s=>livingS(s)&&ag(s)>=17&&s.money>=100,s=>'휴대폰 메신저로 낯선 사람이 급하게 돈을 부탁했다. 지인인 줄 알고 송금하고 나서야 사칭이라는 걸 알았다. (-100만원, 멘탈 -8)',{money:-100,mental:-8}),
 ES('sad',1.2,s=>livingS(s)&&ag(s)>=14&&hd(s,'funeralRegret'),s=>'그날 장례식장에서 도망쳤던 기억이 불쑥 떠올랐다. 조금만 더 곁에 있었더라면. (멘탈 -6)',{mental:-6}),
 ES('familytalk',1.6,s=>livingS(s)&&ag(s)>=18&&s.family!=='rich',s=>'아버지의 어깨가 눈에 띄게 줄어 있었다. 집안 형편이 나아지지 않아 모두가 말을 아낀다. (멘탈 -4, 행복 -3)',{mental:-4,happy:-3}),
 ES('sad',1.4,s=>livingS(s)&&ag(s)>=13&&s.social<=35,s=>'점심시간에 같이 앉을 사람이 없어 화장실에서 도시락을 먹었다. 이런 날이 또 올까 두려웠다. (멘탈 -7, 인맥 -2)',{mental:-7,social:-2})
);
CH.hd_debt={title:'💸 집안 사정',text:s=>'부모님의 사업이 어려워졌다. 말하지 않아도 집안이 무겁다. 어떻게 할까?',opts:[
 {id:'help',label:'💼 알바로 생활비를 보탠다',desc:'+60만원 · 학업 ↓ · 가족과 가까워져요'},
 {id:'study',label:'📚 이를 악물고 공부에 매달린다',desc:'학업 ↑ · 멘탈 ↓ · 훗날을 위해'},
 {id:'talk',label:'🗣️ 부모님과 속마음을 터놓고 이야기한다',desc:'멘탈 ↑ · 서로를 이해해요'}]};
APPLY.hd_debt={
 help:()=>{S.money+=60;applyFx({grade:-3,mental:-3,social:-2,happy:1});playD('convstore');return '💼 방과 후 편의점에서 일을 시작했다. 첫 월급을 어머니께 내밀자 어머니는 말없이 등을 돌려 눈물을 훔쳤다. (+60만원, 학업 -3, 멘탈 -3)'},
 study:()=>{applyFx({grade:4,mental:-5});playD('nightstudy');return '📚 "내가 잘돼야 가족이 웃는다"는 생각으로 독서실에 틀어박혔다. 성적은 올랐지만 잠은 줄고 웃음도 줄었다. (학업 +4, 멘탈 -5)'},
 talk:()=>{applyFx({mental:3,happy:2});playD('familytalk');return '🗣️ 식탁에 둘러앉아 처음으로 속마음을 털어놓았다. 아버지는 "미안하다"고 했고 나는 "괜찮다"고 말했다. 가장 큰 짐을 함께 나눈 기분이었다. (멘탈 +3, 행복 +2)'}
};
CH.hd_layoff={title:'🏢 구조조정',text:s=>'회사가 인력을 줄이려 한다. 불안한 공기 속에서 선택해야 한다.',opts:[
 {id:'stay',label:'💪 성과로 버텨 보겠다',desc:'야근 ↑ · 멘탈 ↓ · 살아남을 수도'},
 {id:'quit',label:'🚪 희망퇴직을 받아들인다',desc:'위로금 + 월급은 끊겨요'}]};
APPLY.hd_layoff={
 stay:()=>{applyFx({health:-4,mental:-6,spec:1});playD('overtime');if(Math.random()<.35){S.job=null;S.stage='hunt';S.stageT=0;S.quitT=3;S.hist.push(`${S.year} 구조조정으로 회사를 떠났다`);return '💪 밤낮으로 매달렸지만 결국 이름이 명단에 올랐다. 사원증을 반납하던 날 복도가 이상하게 길었다. (월급이 끊겼어요)'}return '💪 야근을 마다하지 않은 덕에 이번 구조조정은 무사히 넘겼다. 하지만 동료 몇이 짐을 싸는 모습을 지켜보는 건 쉽지 않았다. (체력 -4, 멘탈 -6)'},
 quit:()=>{S.money+=300;S.job=null;S.stage='hunt';S.stageT=0;S.quitT=3;applyFx({mental:-4,happy:-3});S.hist.push(`${S.year} 희망퇴직으로 회사를 나왔다`);playD('quitjob');return '🚪 위로금 300만원을 받고 회사를 나왔다. 짐 상자를 안고 엘리베이터에 서자 묘한 해방감과 불안이 함께 밀려왔다. (+300만원, 멘탈 -4)'}
};

/* ---------- 슬픔을 달래는 회복 ---------- */
CH.hd_comfort={title:'🌱 누구에게 기댈까',text:s=>`슬픔이 가시지 않는다. 혼자 삼키지 말고 마음을 나눌 곳을 찾아보자. (남은 슬픔 ${s.grief||0}달)`,opts:[
 {id:'friend',label:'🍗 친구에게 털어놓는다',desc:'멘탈 ↑ · 인맥 ↑ · 슬픔이 가벼워져요'},
 {id:'family',label:'👨‍👩‍👧 가족과 추억을 이야기한다',desc:'행복 ↑ · 유대 ↑ · 함께 그리워해요'},
 {id:'write',label:'✉️ 그리운 사람에게 편지를 쓴다',desc:'마음이 정리돼요 · 멘탈 ↑'},
 {id:'alone',label:'🚪 혼자 견디기로 한다',desc:'괜찮은 척해요 · 슬픔이 더 길어져요'}]};
APPLY.hd_comfort={
 friend:()=>{S.grief=Math.max(0,(S.grief||0)-2);applyFx({mental:6,social:2,happy:2});playD('hangang');return '🍗 한강 잔디밭에서 치킨을 앞에 두고 친구에게 모든 걸 털어놓았다. 친구는 말없이 어깨를 두드려 주다가 "울고 싶으면 울어"라고 했다. 한참 울고 나니 속이 조금 풀렸다. (멘탈 +6, 인맥 +2, 행복 +2)'},
 family:()=>{S.grief=Math.max(0,(S.grief||0)-2);applyFx({happy:4,mental:4});(S.kidsList||[]).forEach(k=>k.bond=cl((k.bond||40)+3));playD('familymeal');return '👨‍👩‍👧 식탁에 둘러앉아 그분의 옛이야기를 꺼냈다. 웃음이 섞인 눈물이 오갔다. 같은 사람을 그리워한다는 게 이렇게 따뜻한 일일 줄 몰랐다. (행복 +4, 멘탈 +4)'},
 write:()=>{S.grief=Math.max(0,(S.grief||0)-1);applyFx({mental:5});playD('hobbywrite');return '✉️ 보낼 곳 없는 편지를 밤새 썼다. "고마웠다", "미안했다"는 말을 처음으로 적어 내려가자 가슴을 누르던 돌이 조금 가벼워졌다. (멘탈 +5)'},
 alone:()=>{S.grief=(S.grief||0)+1;applyFx({mental:-2});playD('home');return '🚪 "괜찮아"라고 말하고 돌아서 방문을 닫았다. 혼자 삼킨 슬픔은 밤마다 더 무거워졌다. (멘탈 -2)'}
};
EVENTS.push(
 ES('seongmyo',3,s=>livingS(s)&&(hd(s,'parentLoss')||hd(s,'gpLoss'))&&s.season===2,s=>'추석 연휴, 가족과 함께 성묘를 갔다. 비석 앞에 국화와 과일을 놓고 절을 올렸다. 바람에 풀이 흔들렸고 마음이 이상하게 고요해졌다. (멘탈 +5, 행복 +3)',{mental:5,happy:3},s=>{s.grief=Math.max(0,(s.grief||0)-1)}),
 ES('hangout',2.6,s=>livingS(s)&&s.grief>0&&s.social>=25,s=>'친구들이 말없이 찾아와 곁에 앉아 있어 주었다. 라면 한 냄비를 나눠 먹으며 눈물이 났다. (멘탈 +5, 인맥 +2)',{mental:5,social:2},s=>{s.grief=Math.max(0,s.grief-1)}),
 ES('familytalk',2.4,s=>livingS(s)&&s.grief>0,s=>'가족사진 앨범을 꺼내 함께 넘겨 보았다. 어린 날 웃고 있는 얼굴이 낯설고 정다웠다. (행복 +4, 멘탈 +3)',{happy:4,mental:3},s=>{s.grief=Math.max(0,s.grief-1)}),
 ES('parkwalk',2.2,s=>livingS(s)&&s.grief>0,s=>'새벽 공기를 마시며 오래 걸었다. 해가 뜨는 걸 보며 오랜만에 숨이 깊이 쉬어졌다. (멘탈 +4, 체력 +2)',{mental:4,health:2},s=>{s.grief=Math.max(0,s.grief-1)}),
 ES('phone',2,s=>livingS(s)&&s.grief>0&&s.partner,s=>'연인이 아무 말 없이 손을 꼭 잡아 주었다. 그 온기에 기대 한참을 울었다. (멘탈 +6, 행복 +3)',{mental:6,happy:3},s=>{s.grief=Math.max(0,s.grief-1)}),
 ES('babyroom',2,s=>livingS(s)&&s.grief>0&&(s.kidsList||[]).length,s=>'아이가 말없이 품에 안겨 왔다. 작은 손이 등을 토닥토닥 두드려 주었다. (멘탈 +6, 행복 +4)',{mental:6,happy:4},s=>{s.grief=Math.max(0,s.grief-1)}),
 ES('petplay',2,s=>livingS(s)&&s.grief>0&&s.pet,s=>'반려동물이 곁에 와서 조용히 몸을 기댔다. 쓰다듬는 손에 눈물이 떨어졌다. (멘탈 +5)',{mental:5},s=>{s.grief=Math.max(0,s.grief-1)}),
 ES('church',1.4,s=>livingS(s)&&s.grief>0&&s.faith,s=>'예배당 맨 뒷자리에 앉아 눈을 감았다. 말없이 흐르는 기도 속에서 마음이 조금 가라앉았다. (멘탈 +4)',{mental:4},s=>{s.grief=Math.max(0,s.grief-1)}),
 ES('counseling',1.8,s=>livingS(s)&&s.mental<=40,s=>'학교(회사)의 상담실을 용기 내어 찾았다. 이야기를 들어 주는 사람이 있다는 것만으로도 숨이 트였다. (멘탈 +7)',{mental:7}),
 ES('hangang',1.8,s=>livingS(s)&&s.mental<=45,s=>'친구가 갑자기 "한강 가자"며 불러냈다. 바람을 맞으며 별것 아닌 이야기를 했다. 오랜만에 웃었다. (멘탈 +5, 인맥 +2)',{mental:5,social:2})
);
