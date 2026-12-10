/* ===== 특수부대 루트 (체력 70+ 일 때 입대 선택지에 나온다) =====
 * 선발(지옥주) → 사격·총기 → 유격 → 공수 강하 → 생존 훈련 → 작전 브리핑 → 야간 침투 → 교전 → 훈장
 * 모든 전투 표현은 연기·섬광·실루엣으로만 보여 주는 비가시적 연출이다. 실패해도 다쳐서 돌아올 뿐 목숨을 잃지는 않는다. */
const SF_STEPS={2:'sf_hell',5:'sf_range',8:'sf_yugyuk',11:'sf_jump',14:'sf_survive',17:'sf_brief',19:'sf_infil',20:'sf_battle',22:'sf_medal'};
const SF_MSG={sf_hell:'🔥 특수부대 선발 단계, 일명 지옥주가 시작됐다.',sf_range:'🔫 오늘은 사격과 총기 훈련이다.',sf_yugyuk:'🧗 유격·극기 훈련장에 들어섰다.',sf_jump:'🪂 첫 공수 강하의 날이다.',sf_survive:'🔥 생존·도피 훈련에 투입됐다.',sf_brief:'🗺️ 비밀 작전 브리핑이 소집됐다.',sf_infil:'🌑 어둠이 내린 철책선 앞에 섰다.',sf_battle:'💥 목표 지점에서 갑자기 경계 병력과 마주쳤다.',sf_medal:'🎖️ 부대 전체가 모인 훈장 수여식이다.'};
function sfStep(a,L){
  if(S.stage!=='army'||S.armyType!=='sf'||!S.sf||S.over)return;
  const f=S.sf;f.m++;
  let id=SF_STEPS[f.m];
  const opFrom=+Object.keys(SF_STEPS).find(k=>SF_STEPS[k]==='sf_brief')||17;   // 작전 단계가 시작되는 달 (인생 마을은 복무가 짧아 앞당긴다: 93-army-enlist.js)
  if(id&&f.m>=opFrom&&!f.ok&&id!=='sf_medal')id=null;       // 탈락했거나 임무에서 빠졌다면 작전 단계는 건너뛴다
  if(id==='sf_medal'&&!f.medalDue)id=null;
  if(id)(f.q=f.q||[]).push(id);
  if(!S.pending&&f.q&&f.q.length){const nid=f.q.shift();S.pending=nid;L(SF_MSG[nid],'big')}
}
const sfSk=(n)=>{S.sf.skill+=n};
/* ---- 🔥 선발 단계 ---- */
CALS('sf_hell','🔥 지옥주','며칠째 잠도 못 자고 얼음장 같은 물속과 산길을 오가고 있다. 포기하는 동기들이 하나둘 떨어져 나간다. 어떻게 할까?',[
 ['push','🔥 이를 악물고 끝까지 간다','체력이 높을수록 통과 확률 ↑','sfhell',null,s=>{if(Math.random()<.58+s.health/240){applyFx({health:-8,mental:-4,happy:4});sfSk(3);return '🔥 의식이 가물가물했지만 마지막 행군을 끝까지 걸었다. 교관이 짧게 "합격"이라고 말했다. 이제 팀의 일원이다. (체력 -8, 멘탈 -4, 행복 +4)'}applyFx({health:-12,mental:-6});S.sf.ok=false;S.armyType='army';S.armyLeft=Math.max(2,6-Math.floor(S.sf.m/3));return '🔥 마지막 구간에서 다리가 풀려 주저앉았다. 선발에서 탈락해 일반 부대로 돌아가게 됐다. 아쉬움이 오래 남았다. (체력 -12, 멘탈 -6)'}],
 ['team','🤝 쓰러진 동기를 부축해 함께 간다','인맥 ↑ · 둘 다 통과하기도 해요','sfhell',null,s=>{if(Math.random()<.78){applyFx({health:-7,mental:-2,social:5,happy:5});sfSk(2);return '🤝 낙오하려는 동기를 어깨에 걸치고 마지막 언덕을 넘었다. 교관이 아무 말 없이 두 사람 모두 명단에 이름을 적었다. (체력 -7, 인맥 +5, 행복 +5)'}applyFx({health:-10,social:3,mental:-3});S.sf.ok=false;S.armyType='army';S.armyLeft=Math.max(2,6-Math.floor(S.sf.m/3));return '🤝 동기를 부축하다 제한 시간을 넘겼다. 탈락했지만 그 동기와는 평생 친구가 됐다. 일반 부대로 돌아간다. (체력 -10, 인맥 +3)'}],
 ['quit','🚪 포기하고 일반 보직으로 돌아간다','가장 안전해요','barracks',{mental:-2,health:2},s=>{S.sf.ok=false;S.armyType='army';S.armyLeft=Math.max(2,6-Math.floor(S.sf.m/3));return '🚪 호루라기를 불고 포기 의사를 밝혔다. 따뜻한 담요와 수프가 건네졌다. 부끄러움 반, 홀가분함 반이었다. (멘탈 -2)'}]]);
/* ---- 🔫 사격·총기 ---- */
CALS('sf_range','🔫 사격·총기 훈련','사격장에 총성이 울린다. 오늘의 평가 과목은 무엇에 집중할까?',[
 ['precise','🎯 정밀 사격에 집중한다','숨을 고르고 한 발씩','sfrange',{mental:1},s=>{sfSk(3);applyFx({spec:3});return '🎯 호흡을 멈추고 방아쇠를 천천히 당겼다. 표적 한가운데 구멍이 모였다. 사수 평가에서 최고점을 받았다. (스펙 +3)'}],
 ['rapid','⚡ 속사와 이동 사격','빠르고 거칠게','sfrange',{health:-1},s=>{sfSk(2);applyFx({health:2,happy:2});return '⚡ 뛰면서 방향을 바꿔 가며 사격했다. 숨이 턱까지 찼지만 반응 속도가 눈에 띄게 늘었다. (체력 +2, 행복 +2)'}],
 ['maintain','🔧 총기 분해·결합과 정비','눈 감고도 하게 돼요','sfrange',{mental:2},s=>{sfSk(1);return '🔧 어둠 속에서 눈을 감고 총을 분해하고 결합했다. 손끝이 기억하는 순서가 마음을 안정시켰다. (멘탈 +2)'}]]);
/* ---- 🧗 유격 ---- */
CALS('sf_yugyuk','🧗 유격·극기 훈련','진흙, 밧줄, 철봉, 높은 탑. 오늘은 한계까지 몰아붙이는 날이다.',[
 ['rappel','🧗 레펠 강하와 장애물 돌파','높은 곳이 두려워도 한 걸음','sfyugyuk',null,s=>{sfSk(3);applyFx({health:-5,mental:-1,happy:3});return '🧗 9미터 탑 가장자리에서 눈을 질끈 감고 뒤로 몸을 던졌다. 줄이 팽팽해지자 오히려 웃음이 났다. (체력 -5, 행복 +3)'}],
 ['march','🥾 완전군장 극기 행군','발이 부르트는 거리','sfyugyuk',null,s=>{sfSk(2);applyFx({health:-8,mental:-3,spec:2});return '🥾 새벽부터 밤까지 걸었다. 군화 안에서 물집이 터졌지만 앞사람의 등만 보고 계속 걸었다. (체력 -8, 멘탈 -3, 스펙 +2)'}],
 ['water','🌊 도하·수중 훈련','차가운 물 속에서 버티기','sfyugyuk',null,s=>{sfSk(2);applyFx({health:-4,mental:2});return '🌊 얼음 같은 강을 장비를 이고 건넜다. 건너편에서 기다리던 따뜻한 국물이 그렇게 맛있을 수 없었다. (체력 -4, 멘탈 +2)'}]]);
/* ---- 🪂 공수 ---- */
CALS('sf_jump','🪂 공수 강하','비행기 문이 열리고 바람 소리가 귀를 때린다. 아래로 펼쳐진 땅이 아득하다.',[
 ['go','🪂 주저 없이 뛰어내린다','용기가 곧 실력이에요','sfjump',{health:-1,happy:5,mental:-1},s=>{sfSk(3);return '🪂 문 앞에 서자마자 뛰었다. 몇 초 뒤 낙하산이 펼쳐지고 정적이 내려앉았다. 눈 아래로 논밭이 점점이 펼쳐졌다. (행복 +5)'}],
 ['wait','😰 망설이다 교관의 호통에 뛴다','결국 뛰긴 뛰어요','sfjump',{mental:-3,happy:2},s=>{sfSk(1);return '😰 문 앞에서 발이 떨어지지 않았다. 교관의 "지금!" 소리에 눈을 감고 뛰었다. 착지하고 나서야 웃음이 터졌다. (멘탈 -3, 행복 +2)'}]]);
/* ---- 🔥 생존 ---- */
CALS('sf_survive','🔥 생존·도피 훈련','보급 없이 산속에서 닷새를 버텨야 한다. 가장 먼저 할 일은?',[
 ['shelter','⛺ 은신처부터 만든다','체온을 지키는 것이 먼저','sfsurvive',{health:2},s=>{sfSk(2);return '⛺ 낙엽과 가지로 눈에 띄지 않는 은신처를 만들었다. 새벽 추위 속에서도 그럭저럭 잠들 수 있었다. (체력 +2)'}],
 ['forage','🌿 물과 먹거리를 찾는다','배고픔은 판단을 흐려요','sfsurvive',{health:-3},s=>{sfSk(2);return '🌿 개울물을 정수하고 먹을 수 있는 풀뿌리를 골랐다. 허기는 가시지 않았지만 몸은 움직였다. (체력 -3)'}],
 ['evade','🕶️ 추적조를 피해 이동한다','잡히지 않으면 합격','sfsurvive',{mental:-2},s=>{if(Math.random()<.65){sfSk(3);return '🕶️ 발자국을 지우고 능선 아래로 돌아 이동했다. 추적조는 끝내 내 흔적을 찾지 못했다. (멘탈 -2)'}applyFx({mental:-2});return '🕶️ 마지막 날 새벽에 추적조에게 붙잡혔다. 어이없이 웃음이 났다. 다음엔 더 잘 숨는다. (멘탈 -2)'}]]);
/* ---- 🗺️ 브리핑 ---- */
CALS('sf_brief','🗺️ 비밀 작전 브리핑','지휘관이 지도를 펼쳤다. "이번 임무는 적 지역 깊숙한 곳의 시설을 확보하고 복귀하는 것이다. 자원자를 받는다."',[
 ['accept','✋ 손을 든다','위험하지만 영광스러워요','sfbrief',{mental:-3},s=>{S.sf.ok=true;S.sf.medalDue=true;return '✋ 망설임 없이 손을 들었다. 지휘관이 고개를 끄덕였다. "새벽 0시 집결. 장비 점검 철저히." 심장이 조용히 빨라졌다. (멘탈 -3)'}],
 ['decline','🛡️ 후방 지원으로 남는다','안전하지만 아쉬워요','sfbrief',{mental:1},s=>{S.sf.ok=false;return '🛡️ 이번에는 후방 통신과 지원을 맡기로 했다. 팀이 출발하는 뒷모습을 보며 조용히 무전기를 잡았다. (멘탈 +1)'}]]);
/* ---- 🌑 침투 ---- */
CALS('sf_infil','🌑 철책선 야간 침투','안개 낀 밤, 경계 철책이 눈앞에 있다. 탐조등이 천천히 능선을 쓸고 지나간다. 어떻게 넘을까?',[
 ['cut','✂️ 탐조등이 돌아간 틈에 철조망을 연다','빠르지만 들킬 위험','sfinfil',null,s=>{if(Math.random()<.5+s.sf.skill*.03){s.sf.route=2;return '✂️ 불빛이 반대로 넘어가는 3초 사이에 철조망을 끊고 몸을 밀어 넣었다. 숨을 죽이고 능선 너머로 사라졌다.'}s.sf.route=0;applyFx({mental:-3});return '✂️ 타이밍이 어긋나 불빛이 코앞을 스쳤다. 낮은 포복으로 엎드려 간신히 위기를 넘겼다. (멘탈 -3)'}],
 ['tunnel','🕳️ 배수로를 통해 조용히 통과한다','느리지만 안전해요','sfinfil',{health:-3},s=>{s.sf.route=1;return '🕳️ 차갑고 좁은 배수로를 기어서 통과했다. 옷은 흠뻑 젖었지만 아무도 우리를 보지 못했다. (체력 -3)'}],
 ['wait','⏳ 경계병이 지나갈 때까지 기다린다','시간이 오래 걸려요','sfinfil',{mental:-1},s=>{s.sf.route=1;return '⏳ 한 시간 가까이 풀숲에 엎드려 기다렸다. 교대 순찰이 지나간 뒤에야 철책을 넘었다. (멘탈 -1)'}]]);
/* ---- 💥 교전 ---- */
CALS('sf_battle','💥 목표 지점의 교전','목표 시설 앞에서 갑자기 경계 병력과 마주쳤다. 섬광과 연기 속에서 판단은 단 몇 초.',[
 ['fight','🔫 팀과 함께 맞서 돌파한다','정면 돌파 · 보상도 위험도 커요','sfbattle',null,s=>sfBattle(.5,'🔫 연막이 퍼지는 사이 팀과 교대로 엄호하며 목표 시설로 전진했다.',1)],
 ['smoke','🌫️ 연막을 터뜨리고 우회한다','침착한 판단','sfbattle',null,s=>sfBattle(.6,'🌫️ 연막탄을 터뜨리고 측면 능선으로 돌아 목표 시설 뒤편에 붙었다.',0)],
 ['extract','🏃 목표 자료만 확보하고 즉시 철수한다','가장 안전한 길','sfbattle',null,s=>sfBattle(.72,'🏃 필요한 자료만 챙겨 곧바로 철수로를 따라 뛰었다. 뒤에서 섬광과 소음이 이어졌다.',-1)]]);
function sfBattle(base,intro,risk){
  const p=Math.min(.93,base+S.sf.skill*.025+(S.health-60)/400+(S.sf.route===2?.04:0));
  if(Math.random()<p){
    S.sf.medalDue=true;S.sf.won=true;applyFx({happy:8,mental:-2,spec:6,social:3});S.hist.push(`${S.year} 특수 작전 성공`);
    return `${intro} 목표를 확보했고 새벽 집결지에서 팀원 모두의 얼굴을 확인했다. 아무도 서로의 이름을 부르지 못하고 그저 어깨를 맞댔다. 작전 성공. (행복 +8, 스펙 +6, 인맥 +3)`;
  }
  S.sf.hurt=true;S.sf.medalDue=true;applyFx({health:-(18+(risk>0?8:0)),mental:-6,spec:3});playD('hospital');S.hist.push(`${S.year} 작전 중 부상, 귀환`);
  return `${intro} 그러나 퇴로에서 부상을 입었다. 팀원들이 나를 업고 집결지까지 이동해 헬기로 후송됐다. 군 병원 침대에서 눈을 뜨니 지휘관이 곁을 지키고 있었다. 임무는 완수했다. (체력 -${18+(risk>0?8:0)}, 멘탈 -6, 스펙 +3)`;
}
/* ---- 🎖️ 훈장 ---- */
CALS('sf_medal','🎖️ 훈장 수여식','단상 위 지휘관이 이름을 부른다. 부대원들의 시선이 한꺼번에 쏟아진다.',[
 ['proud','🎖️ 당당하게 가슴을 펴고 받는다','영광의 순간','sfmedal',null,s=>sfMedal(true)],
 ['modest','🙇 "함께한 팀 모두의 공"이라고 말한다','겸손한 한마디','sfmedal',null,s=>sfMedal(false)]]);
function sfMedal(proud){
  S.medal=true;applyFx({happy:10,spec:8,social:proud?4:7,mental:3});S.hist.push(`${S.year} 무공훈장 수훈`);
  return proud?`🎖️ 지휘관이 가슴에 훈장을 달아 주었다. 거수경례를 하며 눈물이 핑 돌았다. (행복 +10, 스펙 +8, 인맥 +4, 멘탈 +3)`:`🎖️ 훈장을 받은 뒤 "함께한 팀 모두의 공입니다"라고 말하자 부대원들의 박수가 한참 이어졌다. (행복 +10, 스펙 +8, 인맥 +7, 멘탈 +3)`;
}
