/* ===== 🎤 가수 · 🎧 래퍼 · 💖 아이돌: 활동 사이클 + 예능 + 무대 + 노래 가사 자막 (인생 마을 전용) =====
 * 가수: 앨범 콘셉트를 고르고 라이브로 승부 / 래퍼: 비트와 가사 주제를 고르고 배틀·서열 / 아이돌: 컴백 콘셉트를 고르고 팬덤·무대.
 * 노래하는 장면에서는 "주인공: ♪ 가사" 자막이 한 줄씩 나온다. 가사는 모두 이 게임을 위해 새로 쓴 것이다. */
const MU_TIERS={
 '가수':['🚶 길거리 가수','☕ 라이브카페 가수','📈 음원차트 진입 가수','📺 음악방송 1위 가수','🏟️ 단독 콘서트 가수','🌍 월드투어 레전드 가수'],
 '래퍼':['🕳️ 언더그라운드 래퍼','🔥 동네 최강 래퍼','⚔️ 배틀 챔피언','🎧 메이저 래퍼','🏷️ 레이블 대표','👑 힙합 레전드'],
 '아이돌':['🏋️ 연습생','🌱 신인 아이돌','💖 인기 아이돌','🌟 국민 아이돌','🌏 월드투어 아이돌','👑 레전드 아이돌']};
const MU_TH=[0,16,34,52,70,88];
const muTier=f=>{let t=0;MU_TH.forEach((x,i)=>{if(f>=x)t=i});return t};
const MU_ICO={'가수':'🎤','래퍼':'🎧','아이돌':'💖'};
const MU_CON={
 '가수':{
  ballad:{ico:'💔',n:'발라드',scene:'work_record',box:.6,art:.62,desc:'감정을 꾹꾹 눌러 담아요 · 음원 차트와 평단 모두 노려요'},
  dance:{ico:'🔥',n:'댄스팝',scene:'practice_room',box:.78,art:.28,desc:'중독성 있는 후렴 · 음원 차트 1위를 노려요'},
  rock:{ico:'🎸',n:'록·밴드',scene:'concert_hall',box:.5,art:.62,desc:'라이브가 강한 소리 · 공연장에서 빛나요'},
  indie:{ico:'🌙',n:'인디 포크',scene:'busking_street',box:.32,art:.82,desc:'기타 한 대로 내 이야기를 · 입소문과 평단이 좋아요'},
  ost:{ico:'🎬',n:'드라마 OST',scene:'work_record',box:.72,art:.5,desc:'드라마를 타고 흐르는 노래 · 대중 인지도가 쑥 올라요'},
  trot:{ico:'🌸',n:'트로트',scene:'music_show',box:.7,art:.32,desc:'흥과 꺾기 · 무대 어디서나 박수받아요'}},
 '래퍼':{
  flex:{ico:'💎',n:'자랑(Flex)',scene:'work_rap',box:.72,art:.35,desc:'화려한 플로우 · 대중 인기가 빨라요'},
  heart:{ico:'🕯️',n:'진심(자전 이야기)',scene:'work_rap',box:.5,art:.7,desc:'내 이야기를 가사로 · 팬의 마음을 움직여요'},
  diss:{ico:'🗡️',n:'디스 트랙',scene:'rap_battle',box:.66,art:.5,desc:'날 선 한 방 · 화제성은 크지만 서열 싸움이 따라와요'},
  society:{ico:'🏙️',n:'사회 이야기',scene:'work_rap',box:.4,art:.8,desc:'세상을 향한 가사 · 평단이 주목해요'}},
 '아이돌':{
  fresh:{ico:'🌊',n:'청량 콘셉트',scene:'star_practice',box:.78,art:.3,desc:'여름 바다 같은 노래 · 대중성이 높아요'},
  world:{ico:'🪐',n:'세계관 콘셉트',scene:'star_practice',box:.6,art:.58,desc:'이야기가 이어지는 앨범 · 팬덤이 깊어져요'},
  retro:{ico:'📼',n:'레트로 콘셉트',scene:'dressing_room',box:.66,art:.46,desc:'복고의 감성 · 해외 팬이 늘어요'},
  fansong:{ico:'💌',n:'팬송 앨범',scene:'fan_meeting',box:.5,art:.55,desc:'팬을 위한 노래 · 팬덤 결속이 단단해져요'}}};
const MU_SHOW={'가수':'music_show','래퍼':'rap_battle','아이돌':'fan_meeting'};
const LYR={
 ballad:['우산 하나 현관에 아직 서 있어','네가 두고 간 비 오는 날의 인사','잘 지내라는 말이 제일 아팠어','그래도 괜찮다고 웃어 볼게','마지막으로 한 번만 돌아봐 줘','사랑했던 날이 나를 안아 줘'],
 dance:['불을 켜 오늘 밤의 주인공은 나야','심장이 박자보다 먼저 뛰어','Hey 멈추지 마 더 높이 올라가','내일은 몰라 지금만 돌려 줘','손을 들어 모두 하나로 외쳐','Shine shine 우리의 밤'],
 rock:['부서져도 좋아 소리를 질러','낡은 앰프 위로 새벽이 쏟아져','멈추지 않아 이 심장의 드럼','불꽃처럼 던져 버려 망설임을','마지막 코드까지 달려가는 거야','오늘 밤 우리가 노래가 될 거야'],
 indie:['낡은 기타 하나 내 방 창가에','서툰 코드마다 네 이름이 걸려','별이 없는 도시에서도 노래는 켜져','천천히 걸어도 괜찮다는 말','오늘의 나를 안아 주는 멜로디','내일도 이 자리에서 부를게'],
 ost:['그 장면 속에서 나는 걸어가고 있어','엔딩 크레딧이 올라가도 놓지 않을게','네가 웃던 계절을 기억해','다시 시작하는 마음으로','이 노래가 닿는 곳에서 만나','우리의 이야기는 끝나지 않아'],
 trot:['아이고 좋다 인생은 한 번뿐이야','울다가 웃다가 박수 한번 쳐 보자','꺾어라 꺾어 설움은 던져 버려','사랑아 내 사랑아 어디로 가니','오늘만큼은 우리 같이 놀아 보자','내일은 내일의 해가 뜬다네'],
 flex:['새벽 세 시 작업실 불은 안 꺼져','내 플로우 위에선 모두가 숨 죽여','통장은 몰라도 자존심은 두둑해','이 비트는 내 거야 한 번에 접수해','Yeah 지금 이 순간 마이크가 무기','다들 따라와 봐 내 속도를'],
 heart:['엄마 미안해 오늘도 늦었어','반지하 창가의 비트가 나의 친구','아무도 안 믿어 줄 때 가사가 날 믿었어','눈물도 라임이 되던 밤','이 한 줄에 내 전부를 담았어','그러니까 들어 줘 끝까지'],
 diss:['말 많은 입들은 비트 위에서 조용해','가짜 체인은 무게가 달라 한눈에 보여','이름만 걸고 뛰어든 링 위 승부','한 소절에 끝나는 건 네 쪽이야','받아 적어 내 라임을 숙제처럼','다음 라운드는 없을 거야'],
 society:['월세는 오르고 꿈은 줄을 서','지하철 창에 비친 졸린 얼굴들','내일도 출근 오늘도 야근','그래도 우리는 웃음을 라임에 넣어','이 도시의 소음을 비트로 쓸게','들리니 네 곁의 작은 목소리'],
 fresh:['여름 끝에서 만난 너라는 파도','손끝에 닿은 반짝이는 소다 빛깔','두근두근 이 마음 들리니','달려가자 바다가 부르는 곳으로','Wow 햇살이 우리를 비춰 줘','눈부신 오늘을 함께 외쳐'],
 world:['문을 열면 또 하나의 세계가 열려','별의 이름을 부르면 네가 나타나','우리가 만든 이야기의 주인공','시간을 건너 다시 만나는 순간','잊지 마 이 약속을 영원히','다음 장에서 기다릴게'],
 retro:['카세트에 감긴 그날의 노래','네온 불빛 아래 스텝을 맞춰','필름 속 우리는 아직 웃고 있어','Rewind 다시 돌려 줘 그 여름','구식이라 더 반짝이는 우리','밤새 춤추자 끝나지 않게'],
 fansong:['너의 응원봉이 내 별자리야','무대 위에서 가장 먼저 찾는 얼굴','힘들 땐 네 목소리가 불을 켜 줘','우리가 함께한 계절의 이름','고마워 말하면 눈물이 날 것 같아','끝까지 네 곁에서 노래할게'],
 karaoke:['오늘만큼은 마이크를 놓지 않을래','음정은 틀려도 마음은 맞으니까','다 같이 소리 질러 봐 후렴이야','내일은 내일 노래는 지금','한 곡만 더 외치는 밤','우리끼리 최고의 무대'],
 busk:['지나가던 발걸음이 멈추는 순간','밤거리에 기타 소리가 번져','낯선 사람의 박수가 첫 팬이었어','이 거리가 나의 첫 무대','춥지만 노래는 따뜻해','한 곡만 더 들어 줘요']};
const LYR_TITLE={ballad:'우산이 서 있던 자리',dance:'Midnight Spark',rock:'새벽의 드럼',indie:'창가의 기타',ost:'엔딩 크레딧',trot:'인생은 한 번뿐',flex:'작업실 불빛',heart:'반지하의 비트',diss:'가짜 체인',society:'월세와 라임',fresh:'소다 파도',world:'별의 이름',retro:'Rewind 82',fansong:'응원봉 별자리',karaoke:'마이크는 내 거야',busk:'첫 번째 청중'};
/* ---- 자막 오버레이 ---- */
(function(){
  const SING=new Set(['concert_hall','work_record','practice_room','star_practice','work_rap','music_show','busking_street','rap_battle','fan_meeting','karaoke','backstage','dressing_room']);
  for(const sc of SING)if(!W3_MAP['wk:'+sc])W3_MAP['wk:'+sc]={scene:sc,pose:['dressing_room','backstage'].includes(sc)?'idle':'sing'};
  const el=document.createElement('div');el.id='lyr';document.body.appendChild(el);
  const st=document.createElement('style');st.textContent='#lyr{position:fixed;left:50%;bottom:21%;transform:translateX(-50%);z-index:7;max-width:88vw;text-align:center;font-weight:700;font-size:20px;line-height:1.4;color:#fff;text-shadow:0 2px 6px #000,0 0 14px #000a;background:rgba(10,8,20,.55);padding:8px 18px;border-radius:14px;pointer-events:none;transition:opacity .25s;opacity:0}#lyr.on{opacity:1}#lyr small{display:block;font-size:12px;font-weight:600;color:#ffd6f0;letter-spacing:.04em}#lyr b{color:#ffe08a}@media(max-width:640px){#lyr{font-size:15px;bottom:26%}}';document.head.appendChild(st);
  let cur='',timer=null;
  const jobOf=()=>S&&S.job&&S.stage==='job'?S.job.title:'';
  function songFor(sc){
    const job=jobOf();
    if(MU_CON[job]){if(S.muLast&&S.muJob===job&&Math.random()<.75)return S.muLast;const ks=Object.keys(MU_CON[job]);return ks[Math.floor(Math.random()*ks.length)]}
    return sc==='busking_street'?'busk':'karaoke'}
  function sing(sc){
    clearTimeout(timer);const k=songFor(sc);const lines=LYR[k];if(!lines)return;
    const ico=MU_ICO[jobOf()]||'🎤';const iv=jobOf()==='래퍼'?1150:1500;let i=0;
    const step=()=>{
      if(!S||cur!==sc||i>=lines.length){el.classList.remove('on');return}
      el.innerHTML=(i===0?`<small>♪ ${LYR_TITLE[k]}</small>`:'')+`${ico} <b>${S.name}</b>: ♪ ${lines[i]}`;
      el.classList.add('on');i++;timer=setTimeout(step,iv);
    };
    step();
  }
  setInterval(()=>{
    try{
      const sc=(window.W3D&&W3D.S&&W3D.S.scene)||'';
      if(!S||S.over||S.pending){if(el.classList.contains('on')){el.classList.remove('on');cur=''}return}
      if(sc===cur)return;cur=sc;
      if(SING.has(sc))sing(sc);else{clearTimeout(timer);el.classList.remove('on')}
    }catch(e){}
  },350);
})();
/* ---- 예능 · 무대 이벤트 ---- */
const MU_VAR={
 '가수':{id:'sl_mu_var_s',title:'📺 예능 출연: 노래 토크쇼',text:'음악 예능에서 출연 섭외가 왔다. 토크쇼 한가운데에서 MC가 웃으며 묻는다. "이 노래를 쓰게 된 사연이 뭐예요?" 카메라 불이 켜졌다.',opts:[
   ['🎙️ 가창 대결 코너에서 라이브로 실력을 보여 준다','실력',{spec:4,social:2},'라이브 한 소절에 스튜디오가 조용해졌다. 클립이 하루 만에 백만 뷰를 넘겼다.'],
   ['😄 노래 뒷이야기를 솔직하게 풀어 웃음을 만든다','입담',{social:4,happy:3},'솔직한 사연에 MC가 눈시울을 붉혔다. 예능 섭외가 이어졌다.'],
   ['🧘 긴장을 누르고 노래 이야기만 진중하게 한다','진중',{mental:3,spec:3},'진중한 말투가 오히려 인상 깊었다. 음원 순위가 천천히 올랐다.']]},
 '래퍼':{id:'sl_mu_var_r',title:'📺 예능 출연: 힙합 서바이벌',text:'힙합 서바이벌 예능에 합류했다. 첫 미션은 즉석 프리스타일이다. 비트가 시작되고 심사위원 네 명이 팔짱을 끼고 나를 본다.',opts:[
   ['🔥 가장 센 라임으로 승부를 건다','강공',{spec:4,happy:3},'한 방에 심사위원이 의자에서 일어났다. 하이라이트로 방송됐다.'],
   ['😄 유머와 입담을 섞어 분위기를 가져온다','입담',{social:4,happy:3},'웃음과 플로우가 섞이자 객석이 들썩였다. 방송 출연 요청이 이어졌다.'],
   ['🧘 침착하게 박자를 타며 안전한 플로우를 한다','안정',{mental:3,spec:2},'안정적인 플로우로 다음 라운드에 올랐다. 화제성은 작았다.']]},
 '아이돌':{id:'sl_mu_var_i',title:'📺 예능 출연: 아이돌 게임 예능',text:'멤버들과 함께 게임 예능에 출연했다. 벌칙이 걸린 댄스 따라 하기 코너, 카메라가 쉴 새 없이 돌아간다. 땀이 난다.',opts:[
   ['💃 망가져도 열정적으로 춤을 춘다','열정',{happy:4,social:3,health:-1},'망가진 춤이 짤로 퍼지며 팬이 늘었다.'],
   ['🤝 멤버들을 챙기며 팀워크를 보여 준다','팀워크',{social:5,mental:2},'멤버들을 챙기는 모습이 호감을 얻었다. 팬덤이 더 단단해졌다.'],
   ['🎤 즉석 라이브로 반전 실력을 보여 준다','실력',{spec:4,social:2},'예상 밖의 라이브에 스튜디오가 놀랐다. 실력파 이미지가 생겼다.']]}};
const MU_STG={
 '가수':{id:'sl_mu_stg_s',map:'music_show',title:'🏆 음악방송 무대',text:'오늘은 음악방송 생방송 무대다. 1위 후보에 올랐다. 대기실에서 무대 위로 나가는 계단이 길게 느껴진다.',opts:[
   ['🎶 라이브로 한 음 한 음에 집중한다','라이브',{spec:4,mental:2},'무대가 끝나자 객석에서 환호가 터졌다. 실시간 검색어에 올랐다.'],
   ['🤝 팬들과 눈을 맞추며 소통하는 무대를 한다','소통',{social:4,happy:4},'응원봉이 물결쳤다. 팬 카페 글이 폭주했다.'],
   ['🧘 연습한 대로 담담하게 무대를 마친다','안정',{mental:4,spec:2},'흔들림 없는 무대로 안정적인 평가를 받았다.']]},
 '래퍼':{id:'sl_mu_stg_r',map:'rap_battle',title:'⚔️ 랩 배틀 무대',text:'지하 클럽의 랩 배틀 결승이다. 상대는 소문난 강자, 관객이 원을 만들어 둘러쌌다. 비트가 시작된다.',opts:[
   ['🗡️ 상대의 약점을 파고드는 날 선 라임을 던진다','공격',{spec:4,social:-1},'한 방에 관객이 터졌다. 승리했지만 상대 크루가 이를 갈았다.'],
   ['🕯️ 내 이야기를 진심으로 풀어 관객을 사로잡는다','진심',{mental:3,happy:4},'조용해졌던 클럽이 박수로 가득 찼다. 진짜 래퍼라는 소문이 났다.'],
   ['😎 여유 있는 플로우로 관객과 놀며 이긴다','여유',{social:4,happy:3},'여유로운 플로우에 관객이 따라 불렀다. 배틀 챔피언이 됐다.']]},
 '아이돌':{id:'sl_mu_stg_i',map:'fan_meeting',title:'💖 팬미팅',text:'단독 팬미팅 날이다. 객석에 응원봉이 가득하다. 팬 한 명 한 명 이름을 부르는 시간, 손에 땀이 찬다.',opts:[
   ['💌 팬들의 이름과 사연을 기억해 한 명씩 불러 준다','정성',{social:5,happy:3},'기억해 준 이름에 팬들이 눈물을 흘렸다. 팬덤이 더 깊어졌다.'],
   ['💃 준비한 무대를 팬들에게 선물한다','무대',{spec:4,happy:3},'준비한 무대에 객석이 함성으로 가득 찼다.'],
   ['🎤 마지막에 직접 쓴 팬송을 불러 준다','진심',{mental:3,social:3,happy:4},'떨리는 목소리로 부른 노래에 객석이 응원봉을 흔들었다.']]}};
W3_MAP.mu_var={scene:'variety_set',pose:'idle'};
const MU_CY={'가수':'sl_mu_cy_s','래퍼':'sl_mu_cy_r','아이돌':'sl_mu_cy_i'};
for(const k of Object.keys(MU_CON)){
  const cc=MU_CON[k],cid=MU_CY[k];
  const ttl={'가수':'🎤 새 앨범: 어떤 노래를 낼까?','래퍼':'🎧 새 트랙: 어떤 가사를 쓸까?','아이돌':'💖 컴백: 어떤 콘셉트로 나올까?'}[k];
  CH[cid]={title:ttl,grid:1,text:s=>{const t=muTier(s.muFame||0);return `${MU_ICO[k]} 지금까지 ${s.muN||0}번 활동했다. 위상: ${MU_TIERS[k][t]}\n새 작품을 준비할 시간이다. 이번에는 어떤 색으로 갈까?`},
   opts:s=>{const ks=Object.keys(cc).filter(x=>x!==s.muLast);for(let i=ks.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ks[i],ks[j]]=[ks[j],ks[i]]}return ks.slice(0,4).map(x=>({id:x,label:`${cc[x].ico} ${cc[x].n}`,desc:cc[x].desc}))}};
  W3_MAP['mu_plan_'+k]={scene:k==='가수'?'work_record':k==='래퍼'?'work_rap':'star_practice',pose:'idle'};
  EVK[cid]=[null,null,null,'mu_plan_'+k];APPLY[cid]={};
  for(const x of Object.keys(cc))APPLY[cid][x]=()=>{
    const c=cc[x];const t0=muTier(S.muFame||0);const q=Math.random()*.58+Math.min(.42,(S.spec||0)/100*.42);const bx=q*c.box*1.5,ar=q*c.art*1.5;
    let gain=0,out='flop';if(bx>=.6){gain+=6;out='big'}else if(bx>=.38){gain+=4;out='hit'}else if(bx>=.2){gain+=1;out='ok'}else gain-=2;
    let acc='';if(ar>=.52){gain+=5;acc='top'}else if(ar>=.34){gain+=2;acc='good'}
    S.muJob=k;S.muLast=x;S.muN=(S.muN||0)+1;let extra='';
    if(k==='래퍼'&&x==='diss'){S.muBeef=(S.muBeef||0)+1;if(S.muBeef>=2&&Math.random()<.45){gain-=6;extra='\n⚠️ 디스를 맞받아친 상대 크루와 싸움이 커졌다. 서열 논란이 기사로 났다. (멘탈 −3)';applyFx({mental:-3})}}
    if(k==='아이돌'&&t0>=3&&Math.random()<.14){gain-=4;extra='\n📸 사생활 사진이 퍼져 팬덤이 술렁였다. 소속사가 해명문을 냈다. (멘탈 −3)';applyFx({mental:-3})}
    S.muFame=Math.max(0,Math.min(100,(S.muFame||0)+gain));const t1=muTier(S.muFame);
    const place=['작은 라이브카페','지역 방송','온라인 음원 사이트','전국 음원 차트','해외 차트','세계 차트'][t0];
    const verb={big:`${place}에서 1위를 했다. 스트리밍이 끝없이 올랐다.`,hit:`${place}에서 안정적인 인기를 얻었다.`,ok:'조용하지만 팬들의 마음에 남았다.',flop:'기대만큼 반응이 오지 않았다. 한동안 마음이 가라앉았다.'}[out];
    let msg=`${c.ico} ${c.n} 곡이 ${verb}`;if(acc==='top')msg+=' 평단과 팬들이 "올해의 곡"이라 불렀다.';else if(acc==='good')msg+=' 평단의 좋은 평이 이어졌다.';
    if(t1>t0)msg+=`\n🌟 위상이 올랐다: ${MU_TIERS[k][t1]}!`;msg+=extra;
    S.hist.push(`${S.year} ${c.ico} ${c.n} 곡 ${out==='big'?'대박':out==='flop'?'부진':'발표'}`);if(t1>t0)S.hist.push(`${S.year} 🌟 ${MU_TIERS[k][t1]}`);
    applyFx({happy:out==='flop'?-3:5,spec:out==='flop'?1:3,social:acc?3:1,mental:out==='flop'?-2:1,money:out==='big'?200*(t0+1):out==='hit'?90*(t0+1):30});
    S.muShoot=2;S.muScene=c.scene;S.muPrem=(acc||out==='big'||out==='hit')?MU_SHOW[k]:null;
    return msg};
  const v=MU_VAR[k];
  CH[v.id]={title:v.title,grid:1,text:()=>v.text,opts:()=>v.opts.map((o,i)=>({id:'o'+i,label:o[0],desc:o[1]+' · 예능 이미지'}))};EVK[v.id]=[null,null,null,'mu_var'];APPLY[v.id]={};
  v.opts.forEach((o,i)=>APPLY[v.id]['o'+i]=()=>{S.muVarN2=(S.muVarN2||0)+1;S.muFame=Math.min(100,(S.muFame||0)+1);S.hist.push(`${S.year} 📺 ${v.title.replace(/^\S+\s/,'')}`);applyFx(o[2]);return o[3]});
  const g=MU_STG[k];W3_MAP['mu_stg_'+k]={scene:g.map,pose:'sing'};
  CH[g.id]={title:g.title,grid:1,text:()=>g.text,opts:()=>g.opts.map((o,i)=>({id:'o'+i,label:o[0],desc:o[1]}))};EVK[g.id]=[null,null,null,'mu_stg_'+k];APPLY[g.id]={};
  g.opts.forEach((o,i)=>APPLY[g.id]['o'+i]=()=>{S.muStgN2=(S.muStgN2||0)+1;S.muFame=Math.min(100,(S.muFame||0)+2);S.hist.push(`${S.year} 🎤 ${g.title.replace(/^\S+\s/,'')}`);applyFx(o[2]);return o[3]});
}
DEX.push({id:'sl_mu_top',cat:'직업',ico:'🌍',name:'세계가 아는 음악인',rar:5,hint:'가수·래퍼·아이돌로 위상 최고 단계에 오르기',desc:'나라가 달라도 후렴을 따라 부르는 사람들이 있었다.',test:()=>!!(S&&(S.muFame||0)>=88)});
DEX.push({id:'sl_mu_var',cat:'직업',ico:'📺',name:'예능에 나간 날',rar:2,hint:'가수·래퍼·아이돌로 예능에 출연하기',desc:'카메라 불이 켜지자 웃음이 먼저 나왔다.',test:()=>!!(S&&S.muVarN2)});
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(!S||S.over||S.stage!=='job'||!S.job||!MU_CON[S.job.title])return r;
      const k=S.job.title;
      if(S.muJob&&S.muJob!==k){S.muJob=k;S.muFame=0;S.muN=0;S.muLast=null;S.muBeef=0}
      if(!S.pending&&(S.muShoot>0||S.muPrem)&&V.act){
        const sc=S.muShoot>0?S.muScene:S.muPrem;const scenes=W3D.scenes?W3D.scenes():null;
        if(!scenes||scenes[sc]){const key='wk:'+sc;if(!W3_MAP[key])W3_MAP[key]={scene:sc,pose:'sing'};V.act=key;V.start=performance.now();V.until=V.start+SCENE_MS}
        if(S.muShoot>0)S.muShoot--;else S.muPrem=null;return r}
      if(S.pending)return r;
      if(S.muCool>0){S.muCool--;return r}
      if((S.muN||0)<14&&Math.random()<.3){S.pending=MU_CY[k];S.muCool=3;return r}
      if((S.muVarN||0)<4&&Math.random()<.1){S.pending=MU_VAR[k].id;S.muVarN=(S.muVarN||0)+1;S.muCool=2;return r}
      if((S.muStgN||0)<4&&(S.muFame||0)>=8&&Math.random()<.1){S.pending=MU_STG[k].id;S.muStgN=(S.muStgN||0)+1;S.muCool=2;return r}
    }catch(e){console.warn('music-careers',e)}
    return r;
  };
})();
