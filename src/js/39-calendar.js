/* ===== 학교 행사 선택(체육대회·수학여행·축제·졸업식) · 추석(매년 9월) · 운전면허/자동차 ===== */
function CALS(id,title,text,opts){
  CH[id]={title,text:typeof text==='function'?text:()=>text,opts:opts.map(o=>({id:o[0],label:o[1],desc:o[2],lock:o[7]}))};
  APPLY[id]={};(window.EVSC=window.EVSC||{})[id]=opts.map(o=>o[3]).filter(Boolean);   // 선택지별 장면(고르기 전 장면 고를 때 쓴다, 89b)
  for(const o of opts)APPLY[id][o[0]]=()=>{if(o[3])playD(o[3]);if(o[4])applyFx(o[4]);if(o[6])o[6](S);return typeof o[5]==='function'?o[5](S):o[5]};
}
/* ---- 🏃 체육대회 ---- */
CALS('cl_sports','🏃 학교 체육대회','운동장에 만국기가 걸리고 반별 천막이 섰다. 어떤 종목에 나갈까?',[
 ['run','🏃 반 대표 이어달리기 선수로 뛴다','체력이 좋을수록 이길 확률 ↑','sportsdayrun',null,s=>{if(Math.random()<.3+s.health/220){applyFx({happy:7,social:4,health:2});return '🏃 마지막 주자로 바통을 받아 앞선 아이를 제쳤다! 반 전체가 일어나 소리를 질렀다. (행복 +7, 인맥 +4, 체력 +2)'}applyFx({happy:2,social:2,health:1});return '🏃 아깝게 2등으로 들어왔다. 그래도 반 아이들이 달려와 어깨를 두드려 줬다. (행복 +2, 인맥 +2)'}],
 ['ball','⚽ 반 대항 피구·축구에 나간다','몸싸움도 웃음도 많아요','sportsdayball',{health:1},s=>{if(Math.random()<.5){applyFx({happy:6,social:4});return '⚽ 마지막 골을 넣어 반이 이겼다. 서로 얼싸안고 운동장을 한 바퀴 돌았다. (행복 +6, 인맥 +4)'}applyFx({happy:3,social:2});return '⚽ 져서 아쉬웠지만 끝나고 다 같이 먹은 음료수가 제일 맛있었다. (행복 +3, 인맥 +2)'}],
 ['cheer','📣 응원단으로 목이 터져라 응원한다','인맥 ↑ · 목이 쉴 수 있어요','sportsdaycheer',{social:5,happy:5,health:-1},'📣 응원 도구를 흔들며 반 아이들 이름을 불렀다. 목이 쉬었지만 응원상은 우리 반이 가져갔다. (인맥 +5, 행복 +5)'],
 ['rest','🧃 그늘에서 친구와 구경한다','쉬엄쉬엄 · 매점 들르기','sportsdayrest',{happy:2,mental:2,money:-1},'🧃 천막 그늘에 앉아 친구와 매점 얼음컵을 나눠 마셨다. 운동장의 함성이 멀게 들렸다. (행복 +2, 멘탈 +2)']]);
/* ---- 🎤 수학여행 ---- */
CALS('cl_trip','🚌 수학여행의 밤','첫날 밤 수련원 강당에서 반별 장기자랑이 열린다. 어떻게 보낼까?',[
 ['sing','🎤 무대에서 노래를 부른다','사교성이 높을수록 환호 ↑','tripsing',null,s=>{if(Math.random()<.45+s.social/220){applyFx({happy:8,social:5,mental:2});return '🎤 마이크를 잡자 처음엔 목소리가 떨렸지만 후렴에서 모두가 따라 불렀다. 전교생이 환호했다. (행복 +8, 인맥 +5, 멘탈 +2)'}applyFx({happy:3,social:1,mental:-1});return '🎤 첫 소절에서 박자를 놓쳤다. 그런데 친구들이 더 크게 웃으며 박수를 쳐 줬다. 이상하게 뿌듯했다. (행복 +3, 인맥 +1)'}],
 ['dance','💃 친구들과 춤 팀으로 나선다','연습 시간이 길었지만 추억 +++','tripdance',{happy:7,social:5,health:-1},'💃 며칠 연습한 안무를 무대 위에서 한 번에 맞췄다. 마지막 포즈에서 모두가 숨을 몰아쉬며 웃었다. (행복 +7, 인맥 +5)'],
 ['cheer','👏 객석에서 박수 치며 응원한다','부담 없이 즐겨요','tripcheer',{happy:4,social:2},'👏 객석 맨 앞줄에서 친구의 무대를 응원봉을 흔들며 지켜봤다. 함께 소리 지르는 것도 충분히 신났다. (행복 +4, 인맥 +2)'],
 ['room','🛏️ 숙소에서 베개 싸움과 수다','밤새 이야기하다 잠들어요','triproom',{happy:6,social:4,health:-1},'🛏️ 선생님 순찰을 피해 이불 속에서 속닥거리다 베개가 날아왔다. 새벽까지 이어진 수다가 오래 기억에 남았다. (행복 +6, 인맥 +4)']]);
/* ---- 🍢 축제 ---- */
CALS('cl_festival','🎪 학교 축제','교정에 부스가 줄지어 섰다. 올해 축제는 어떻게 즐길까?',[
 ['booth','🍢 우리 반 부스를 운영한다','수익은 반 기금으로, 조금은 내 몫','festbooth',null,s=>{const m=ri(2,14);applyFx({money:m,social:4,happy:4,health:-1});return `🍢 앞치마를 두르고 떡볶이를 팔았다. 줄이 길어 손이 바빴지만 매진이 되자 다 같이 환호했다. (돈 +${m}만원, 인맥 +4, 행복 +4)`}],
 ['stage','🎭 무대 공연에 나간다','떨리지만 박수를 받아요','feststage',null,s=>{if(Math.random()<.55+s.social/300){applyFx({happy:8,social:5});return '🎭 조명 아래에서 춤을 췄다. 앙코르를 외치는 소리에 손끝까지 짜릿했다. (행복 +8, 인맥 +5)'}applyFx({happy:3,mental:-1});return '🎭 중간에 안무를 잊어버려 웃으며 마무리했다. 그래도 끝까지 서 있었다는 게 자랑스러웠다. (행복 +3)'}],
 ['wander','🎡 친구들과 부스를 구경하며 논다','간식 먹고 사진 찍고','festival',{happy:5,social:3,money:-3},'🎡 친구들과 부스를 돌며 츄러스를 먹고 인생네컷을 찍었다. 해가 지도록 교정을 떠나지 못했다. (행복 +5, 인맥 +3, -3만원)'],
 ['skip','🏠 일찍 집에 돌아간다','조용히 쉬어요','room',{mental:2,happy:-1},'🏠 사람 많은 곳이 힘들어 일찍 집에 왔다. 창밖으로 먼 축제 음악이 희미하게 들렸다. (멘탈 +2, 행복 -1)']]);
/* ---- 🎓 졸업식 ---- */
const gradOpts=(lbl)=>[
 ['family','💐 가족과 꽃다발·사진, 외식','가족과 함께하는 날','gradfamily',{happy:6,mental:3,money:-5},`💐 ${lbl} 졸업식 날 가족이 꽃다발을 들고 서 있었다. 사진을 수십 장 찍고 고기를 먹으러 갔다. (행복 +6, 멘탈 +3, -5만원)`],
 ['friends','🎉 친구들과 뒤풀이한다','교복에 낙서하고 분식집으로','gradfriends',{happy:6,social:4,money:-3},`🎉 ${lbl} 졸업장을 든 채 친구들과 교복에 서로 낙서를 하고 분식집에서 한참을 떠들었다. 헤어지기 싫어 자꾸 돌아봤다. (행복 +6, 인맥 +4)`],
 ['teacher','💌 선생님께 편지를 드린다','마음을 전해요','gradletter',{mental:4,happy:3},'💌 미리 써 둔 편지를 담임 선생님께 건넸다. 선생님이 눈가를 훔치며 "잘 해낼 거야"라고 말해 주셨다. (멘탈 +4, 행복 +3)'],
 ['alone','🚶 조용히 교정을 한 바퀴 돈다','혼자 시간을 갖고 싶어요','gradalone',{mental:2,happy:2},'🚶 사람들이 빠진 교정을 한 바퀴 걸었다. 교문 앞에서 한 번 돌아서서 건물을 올려다봤다. (멘탈 +2, 행복 +2)']];
CALS('cl_gradMid','🎓 중학교 졸업식','졸업장을 받아 든 날. 오늘을 어떻게 보낼까?',gradOpts('중학교'));
CALS('cl_gradHigh','🎓 고등학교 졸업식','고등학교 마지막 날. 오늘을 어떻게 보낼까?',gradOpts('고등학교'));
/* 대학교 졸업식: 마을 판에서 4학년을 마칠 때 한 번(10-events.js) */
CALS('sl_gradUniv','🎓 대학교 졸업식','학사모를 쓰는 날. 오늘을 어떻게 보낼까?',gradOpts('대학교').map(o=>o[0]==='friends'?['friends','🎉 동기들과 뒤풀이한다','학사모를 던지며 사진을',o[3],o[4],'🎉 동기들과 학사모를 하늘로 던지고 밤늦게까지 지난 이야기를 나눴다. (행복 +6, 인맥 +4)']:o));
/* ---- 🌕 추석 (매년 9월) ---- */
CH.cl_chuseok={title:'🌕 추석',text:s=>hd(s,'parentLoss')?'올해도 추석이 돌아왔다. 한 자리가 비어 있는 상 위로 보름달이 떴다. 어떻게 보낼까?':'오랜만에 온 가족이 모였다. 상 위에 전과 송편이 가득하다. 어떻게 보낼까?',opts:s=>{
  const L=[{id:'help',label:'🥟 송편을 빚고 차례상 차리는 걸 돕는다',desc:'가족과 가까워져요'},{id:'greet',label:'🧧 어른들께 인사드리고 용돈을 받는다',desc:'덕담과 용돈'},{id:'hide',label:'😮‍💨 잔소리가 길어져 방에서 쉰다',desc:'혼자만의 시간'},{id:'grave',label:'🪦 성묘를 따라간다',desc:'조상님께 인사해요'}];
  if(s.partner&&!s.married)L.splice(3,0,{id:'meet',label:'💑 연인을 가족에게 소개한다',desc:'용기가 필요해요'});return L}};
APPLY.cl_chuseok={
 help:()=>{playD('chuseok');applyFx({happy:4,mental:2,social:1});return '🥟 할머니 옆에 앉아 송편 반죽을 동그랗게 빚었다. 삐뚤빼뚤한 내 송편을 보고 온 가족이 웃었다. 차례상이 차려지자 집 안이 고요하고 따뜻해졌다. (행복 +4, 멘탈 +2)'},
 greet:()=>{playD('chuseok');const m=ri(5,20);applyFx({happy:3,money:m,social:1});return `🧧 어른들께 큰절을 올리자 "잘 컸다, 건강해라" 덕담과 함께 봉투가 건네졌다. (행복 +3, 용돈 +${m}만원)`},
 hide:()=>{playD('room');applyFx({mental:2,happy:-1});return '😮‍💨 취업과 성적 이야기가 시작되자 슬쩍 방으로 들어왔다. 문 너머로 들리는 웃음소리가 묘하게 위안이 됐다. (멘탈 +2, 행복 -1)'},
 grave:()=>{playD('seongmyo');applyFx({mental:3,happy:1});return '🪦 산소 앞에 국화와 과일을 놓고 절을 올렸다. 가을바람에 풀이 흔들렸고 마음이 이상하게 고요해졌다. (멘탈 +3, 행복 +1)'},
 meet:()=>{playD('chuseok');if(Math.random()<.7){applyFx({happy:6,mental:2,social:2});return '💑 연인을 처음 가족에게 소개했다. 할머니가 송편을 한 움큼 쥐여 주셨고 엄마는 "밥은 잘 먹이냐"고 물으셨다. 어색했지만 다정한 하루였다. (행복 +6, 멘탈 +2)'}applyFx({happy:1,mental:-3});return '💑 연인을 소개했지만 친척들의 질문 공세에 두 사람 모두 진땀을 뺐다. 돌아오는 길에 마주 보고 한참 웃었다. (행복 +1, 멘탈 -3)'}
};
function overseasNow(a){return (S.abroadT>0)||(a==='travel'&&!!(DEST[S.dest]||{}).ov)}
function calendarMoment(a,L){
  /* 졸업식은 학교마다 꼭 한 번: 그 달에 작은 갈림길이 먼저 잡혀도 밀어내고 연다(놓치면 다음 달) */
  if(!S.over&&S.name&&(S.stage==='middle'||S.stage==='high')&&S.stageT>=(S.stage==='middle'?MIDDLE_LEN-1:11)&&(monthNo()===12||monthNo()===1||monthNo()===2)&&(!S.pending||/^(lt_|dm_|tm_)/.test(S.pending))){
    const c=(S.cal=S.cal||{}),k='gr'+S.stage;
    if(!c[k]){c[k]=1;S.pending=S.stage==='middle'?'cl_gradMid':'cl_gradHigh';L('🎓 졸업식 날이 왔다.','big');return}
  }
  if(S.pending||S.over||!S.name)return;
  const mn=monthNo(),y=S.year,st=S.stage,f=(S.cal=S.cal||{}),open=(id,msg)=>{S.pending=id;L(msg,'big')};
  if(st==='middle'||st==='high'){
    if(mn===5&&f.sp!==y){f.sp=y;return open('cl_sports','🏃 오늘은 학교 체육대회 날이다.')}
    if(mn===10&&S.stageT>=4&&!f['tr'+st]){f['tr'+st]=1;return open('cl_trip','🚌 기다리던 수학여행을 떠났다.')}
    if(mn===11&&f.fe!==y){f.fe=y;return open('cl_festival','🎪 학교 축제가 열렸다.')}
  }
  if(mn===9&&f.ch!==y&&['middle','high','univ'].includes(st)&&!f['ch'+st]&&!overseasNow(a)){f.ch=y;f['ch'+st]=1;return open('cl_chuseok','🌕 추석이 돌아왔다. (친척들을 만나는 날)')}   /* 친척 모임은 중학교·고등학교·대학교 때 한 번씩, 인생에 세 번만 */
}
/* ---- 🪪 운전면허 · 🚗 자동차 ---- */
CH.cl_fender={title:'💥 접촉사고',text:()=>'신호 대기 중 뒤에서 쿵 하는 소리가 났다. 내려서 보니 범퍼가 살짝 찌그러졌다. 어떻게 할까?',opts:[
 {id:'ins',label:'🧾 보험사에 접수한다',desc:'-20만원 · 가장 정석이에요'},
 {id:'settle',label:'🤝 현장에서 합의한다',desc:'-60만원 · 빨리 끝나요'},
 {id:'run',label:'🏃 못 본 척 그냥 간다',desc:'뺑소니예요 · 들키면 큰일'}]};
APPLY.cl_fender={
 ins:()=>{playD('carfender');applyFx({money:-20,mental:-1});return '🧾 사진을 찍고 서로 연락처를 교환한 뒤 보험사에 접수했다. 절차는 번거로웠지만 마음은 편했다. (-20만원, 멘탈 -1)'},
 settle:()=>{playD('carfender');applyFx({money:-60});return '🤝 상대 운전자와 수리비를 즉석에서 합의했다. 서로 "다음엔 조심합시다"라고 인사하고 헤어졌다. (-60만원)'},
 run:()=>{playD('carfender');if(Math.random()<.55){S.delinq=cl((S.delinq||0)+12);applyFx({mental:-8,money:-300});return '🏃 그냥 출발했지만 블랙박스 영상이 증거로 남아 있었다. 며칠 뒤 경찰 연락과 함께 벌금과 합의금을 물어야 했다. (멘탈 -8, -300만원, 일탈 지수 +12)'}applyFx({mental:-4});return '🏃 그냥 지나쳤지만 하루 종일 가슴이 두근거렸다. 다시는 이러지 말아야겠다고 생각했다. (멘탈 -4)'}
};
EVENTS.push(
 ES('cardrive',3,s=>civ(s)&&s.car&&s.partner,s=>'연인을 옆자리에 태우고 해안 도로로 드라이브를 나갔다. 창문을 내리자 바람과 노래가 같이 들어왔다. (행복 +6, 멘탈 +3)',{happy:6,mental:3}),
 ES('cardrive',3,s=>civ(s)&&s.car,s=>'퇴근길 한적한 도로를 달리다 좋아하는 노래가 나왔다. 일부러 먼 길로 돌아갔다. (멘탈 +4, 행복 +3)',{mental:4,happy:3}),
 ES('carfender',1.3,s=>civ(s)&&s.car,s=>'신호 대기 중 뒤차가 살짝 들이받았다. 범퍼가 찌그러졌다.',{},s=>{S.pending='cl_fender'}),
 ES('cargarage',1.8,s=>civ(s)&&s.car,s=>'시동이 걸리지 않아 견인차를 불렀다. 정비소 사장님이 "배터리랑 타이밍 벨트가 문제네요"라고 했다. (-60만원, 멘탈 -1)',{money:-60,mental:-1}),
 ES('carfine',1.5,s=>civ(s)&&s.car,s=>'무심코 달리다 과속 단속 카메라가 번쩍였다. 며칠 뒤 과태료 고지서가 날아왔다. (-12만원, 멘탈 -1)',{money:-12,mental:-1}));
