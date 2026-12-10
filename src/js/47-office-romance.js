/* ===== 💘 사내 연애: 같이 일하는 사람이 나를 계속 좋아한다 =====
 * S.cw = {st, n}  st: 1=눈치 · 2=확신 · 3=연애 중 · 4=거절했지만 계속 구애 · 5=시간을 달라고 함 · 6=끝
 * 상대 이성이 자동으로 정해지고, 눈에 하트가 들어온 모습(장면)이 나온다. */
W3_EXTRA.push(['office_crush','idle',['jc_scene']]);
const CWN_M=['민수','지훈','현우','도윤','준서','태오'],CWN_F=['서연','지민','하은','수빈','유진','채원'];
const cwName=()=>S.cw?S.cw.n:'그 사람';
const cwSub=n=>`${n}${batch(n)?'이':'가'}`;
const cwOk=s=>s.stage==='job'&&!s.partner&&!s.married&&!['수행','종교','프로'].includes((s.job||{}).tier)&&(s.year-2000)>=21;
function cwStart(s){if(!s.cw)s.cw={st:1,n:pick(s.male?CWN_F:CWN_M)}}
/* ---- 선택지 이야기 ---- */
CALS('jc_hint','💘 자꾸 눈이 마주친다','옆자리 동료가 며칠째 내 책상에 간식을 올려 두고 간다. 눈이 마주치면 얼굴이 붉어진다. 어떻게 할까?',[
 ['talk','🙂 먼저 웃으며 말을 걸어 본다','관계가 가까워져요','jc_scene',null,s=>{s.cw.st=2;applyFx({happy:5,social:3});return `🙂 "간식 고마워요, 같이 점심 먹을래요?"라고 먼저 말했다. ${cwSub(cwName())} 놀란 눈으로 한참 쳐다보다 환하게 웃었다. 눈에 정말 하트가 들어온 것 같았다. (행복 +5, 인맥 +3)`}],
 ['ignore','🤐 모른 척하고 지낸다','불편해지는 건 싫어요','jc_scene',null,s=>{s.cw.st=2;applyFx({mental:-2});return `🤐 일부러 책상 쪽을 보지 않았다. 그래도 ${cwName()}의 시선이 등 뒤에서 느껴졌다. 모른 척하는 것도 힘들다. (멘탈 -2)`}],
 ['distance','↔️ 선을 긋고 거리를 둔다','일은 일이에요','jc_scene',null,s=>{s.cw.st=4;applyFx({social:-2,mental:-1});return `↔️ 일부러 업무 이야기만 했다. ${cwName()}의 얼굴이 살짝 굳었지만 곧 미소로 덮었다. 그래도 간식은 계속 책상에 놓여 있었다. (인맥 -2, 멘탈 -1)`}]]);
CALS('jc_confess','💘 퇴근길 고백','퇴근길 엘리베이터에서 둘만 남았다. 한참 망설이던 동료가 입을 열었다. "저… 사실 오래전부터 좋아했어요."',[
 ['yes','❤️ 나도 좋아한다고 말한다','사내 연애의 시작','jc_scene',null,s=>{s.cw.st=3;s.partner=true;s.hist.push(`${s.year} 사내 연애 시작`);applyFx({happy:14,mental:3,social:2});return `❤️ "나도 사실 신경 쓰였어요"라고 답했다. ${cwSub(cwName())} 얼굴이 새빨개지며 웃었다. 엘리베이터가 1층에 도착할 때까지 두 사람 다 말이 없었다. 그날 밤 퇴근길 지하철이 유난히 환했다. (행복 +14, 멘탈 +3)`}],
 ['no','🙏 정중히 거절한다','마음이 없어요','jc_scene',null,s=>{s.cw.st=4;applyFx({mental:-3,social:-1});return `🙏 "고마워요, 하지만 마음을 받을 수가 없어요"라고 말했다. ${cwName()}는 고개를 끄덕였지만 눈빛이 오래 흔들렸다. 다음 날부터 책상 위 간식이 사라졌다… 가 이틀 뒤 다시 나타났다. (멘탈 -3)`}],
 ['wait','⏳ 시간을 달라고 한다','생각할 시간이 필요해요','jc_scene',null,s=>{s.cw.st=5;applyFx({mental:-1,happy:2});return `⏳ "조금만 시간을 줄 수 있어요?"라고 답했다. ${cwName()}는 환하게 웃으며 "얼마든지요"라고 했다. 그날부터 복도에서 마주칠 때마다 서로 귀가 빨개졌다. (행복 +2)`}]]);
CALS('jc_secret','💘 사내 연애 들킬 위기','회식 자리에서 동료가 "둘이 요즘 뭔가 수상하다?"라고 농담을 던졌다. 모두의 시선이 쏠렸다. 어떻게 할까?',[
 ['open','📣 솔직하게 공개한다','당당하게','jc_scene',{happy:6,social:4},s=>`📣 "맞아요, 사귀고 있어요"라고 말하자 회식 자리에 박수와 환호가 터졌다. 팀장님이 건배를 제안했다. 비밀이 없어지니 마음이 오히려 가벼웠다. (행복 +6, 인맥 +4)`],
 ['hide','🤫 끝까지 시치미를 뗀다','비밀 연애를 이어 가요','jc_scene',null,s=>{if(roll(.6)){applyFx({happy:4,mental:-1});return '🤫 "그냥 친한 사이예요"라며 웃어넘겼다. 테이블 아래서 서로 손을 꼭 잡았다. 비밀이 있어 더 설레는 밤이었다. (행복 +4)'}applyFx({mental:-4,social:-2});return '🤫 어색하게 부정하다 오히려 더 들켰다. 다음 날부터 사내 메신저에 소문이 돌았다. (멘탈 -4, 인맥 -2)'}],
 ['transfer','🚪 한 사람이 부서를 옮기자고 한다','공과 사를 구분해요','jc_scene',{mental:-2,happy:2,spec:2},s=>`🚪 "우리 둘 중 한 명이 부서를 옮기는 게 좋겠어요"라고 먼저 말했다. 번거롭지만 어쩐지 어른스러운 선택이었다. (멘탈 -2, 스펙 +2)`]]);
CALS('jc_keep','💘 계속되는 마음','거절했는데도 동료가 여전히 책상 위에 따뜻한 커피를 놓고 간다. 눈에는 여전히 하트가 가득하다. 어떻게 할까?',[
 ['accept','💞 이제 마음이 열려 받아들인다','시간이 마음을 바꿨어요','jc_scene',null,s=>{s.cw.st=3;s.partner=true;s.hist.push(`${s.year} 사내 연애 시작`);applyFx({happy:12,mental:2});return `💞 몇 달 동안 변하지 않는 마음에 어느새 나도 흔들리고 있었다. 퇴근길에 먼저 "커피 고마워요, 같이 걸을까요?"라고 말했다. ${cwSub(cwName())} 믿기지 않는다는 듯 웃었다. (행복 +12, 멘탈 +2)`}],
 ['clear','🙅 확실하게 마음이 없다고 다시 말한다','서로를 위해서','jc_scene',null,s=>{s.cw.st=6;applyFx({mental:-4,happy:-1,social:-1});return `🙅 단호하지만 부드럽게 마음이 없다고 다시 말했다. ${cwName()}는 한참 말없이 있다가 "알겠어요. 이제 그만할게요"라고 했다. 그날 이후 둘 다 조금 쓸쓸했다. (멘탈 -4)`}]]);
/* ---- 이벤트 흐름 ---- */
const cwEv=(w,ok,txt,fx,after,scene)=>ES(scene||'jc_scene',w,s=>s.stage==='job'&&ok(s),txt,fx||{},after);
EVENTS.push(
 cwEv(3,s=>cwOk(s)&&!s.cw,s=>{cwStart(s);return `☕ 옆자리의 ${cwName()}가 아침마다 책상 위에 커피를 놓고 가기 시작했다. 눈이 마주치면 얼굴이 빨개져서 서둘러 모니터로 시선을 돌린다. 설마… 나를? (행복 +2)`},{happy:2}),
 cwEv(3,s=>cwOk(s)&&s.cw&&s.cw.st===1,s=>'💘 회의 시간 내내 누군가의 시선이 느껴졌다. 고개를 돌리자 눈이 마주쳤고, 상대의 눈에는 하트가 반짝이는 것 같았다.',{},s=>{S.pending='jc_hint'}),
 cwEv(3,s=>cwOk(s)&&s.cw&&s.cw.st===2,s=>`🌙 야근하던 밤, ${cwName()}가 말없이 따뜻한 차를 내 책상에 올려 두고 갔다. 포스트잇에 작은 하트와 "힘내요"가 적혀 있었다. (행복 +3)`,{happy:3},s=>{S.pending='jc_confess'}),
 cwEv(2.4,s=>s.cw&&s.cw.st===5&&!s.partner,s=>`⏳ 시간을 달라고 한 뒤로 ${cwName()}는 아무것도 재촉하지 않는다. 복도에서 마주칠 때마다 작게 손을 흔들 뿐이다. 오히려 마음이 먼저 간다.`,{},s=>{S.pending='jc_confess'}),
 cwEv(2.6,s=>s.cw&&s.cw.st===4&&!s.partner,s=>`🌸 거절했는데도 ${cwName()}는 여전히 점심시간마다 내 자리 쪽을 슬쩍 본다. 눈빛에 변함없는 하트가 있다.`,{},s=>{if(Math.random()<.55)S.pending='jc_keep'}),
 cwEv(3,s=>s.cw&&s.cw.st===3&&s.partner,s=>`💞 점심시간, ${cwName()}가 구석 자리에서 직접 만든 도시락을 몰래 건넸다. 반찬 하나하나에 하트 모양 달걀이 올라가 있었다. 직장에서 비밀 하나가 생긴 기분이다. (행복 +6)`,{happy:6}),
 cwEv(3,s=>s.cw&&s.cw.st===3&&s.partner,s=>`🌃 야근 중 사무실에 둘만 남았다. 모니터 불빛 아래서 어깨가 살짝 닿았다. 둘 다 아무 말도 하지 않았지만 심장 소리가 컸다. (행복 +5, 멘탈 +2)`,{happy:5,mental:2}),
 cwEv(2.4,s=>s.cw&&s.cw.st===3&&s.partner&&!s.cw.out,s=>`🍻 회식 자리가 길어지던 때, 팀원들이 우리 둘의 분위기를 눈치채기 시작했다.`,{},s=>{S.pending='jc_secret';s.cw.out=true}),
 cwEv(2,s=>s.cw&&s.cw.st===3&&s.partner,s=>`📱 사내 메신저에 "오늘 저녁 뭐 먹을래요?"라는 메시지가 떴다. 업무 창을 닫는 척하며 한참 웃었다. 같은 팀이라 더 짜릿하다. (행복 +5)`,{happy:5}),
 cwEv(1.4,s=>s.cw&&s.cw.st===3&&s.partner,s=>`⚠️ 팀 프로젝트에서 서로 의견이 갈려 회의실에서 언쟁이 났다. 퇴근길까지 말을 하지 않다가, 편의점 앞에서 먼저 사과했다. (멘탈 -3, 행복 +3)`,{mental:-3,happy:3}),
 cwEv(1.2,s=>s.cw&&s.cw.st===3&&s.partner,s=>`🎁 기념일에 책상 서랍에 몰래 작은 선물이 들어 있었다. 열어 보니 같이 찍은 사진이 담긴 열쇠고리였다. (행복 +7)`,{happy:7}));
const CWEV=EVENTS.splice(EVENTS.length-11,11);   // 일반 이벤트 추첨과 별개로, 사내 연애 전용 진행기가 매달 확률로 굴린다
function cwStep(a,L){
  if(S.pending||S.over||S.stage!=='job')return;
  const st=S.cw?S.cw.st:0,pr=!S.cw?(cwOk(S)?.05:0):st===1?.22:st===2?.22:st===5?.15:st===4?.12:st===3?.2:0;
  if(Math.random()>pr)return;
  const pool=CWEV.filter(e=>{try{return e.ok(S)}catch(x){return false}});if(!pool.length)return;
  const tot=pool.reduce((t,e)=>t+e.w,0);let r=Math.random()*tot,c=pool[0];for(const e of pool){if((r-=e.w)<=0){c=e;break}}
  L(c.t(S),'big');applyFx(c.f||{});if(c.after)c.after(S);playD('jc_scene');
}
/* ---- 도감 ---- */
DEX.push({id:'officelove',cat:'특별',ico:'💘',name:'사내 연애',rar:2,hint:'같이 일하는 사람의 마음을 받아들이면',desc:'눈에 하트가 가득한 직장 동료와 사내 연애를 시작했다.',test:()=>!!(S.cw&&S.cw.st===3)});
