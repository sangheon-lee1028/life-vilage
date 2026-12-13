/* ===== 🎤 콘서트 관람 (놀기·여행 칸): 래퍼 공연 · 아이돌 콘서트 · 가수 콘서트 · 야외 페스티벌 =====
 * 장면은 world3d/src/05-0560-concert.js (cc_rap · cc_idol · cc_singer · cc_fest).
 * 표를 구하는 운(피켓팅), 연인과 함께 가면 더 즐겁고, 가수·래퍼 직업이라면 영감을 얻는다. */
Object.assign(ACT,{concert:{n:'콘서트',i:'🎤',fx:{happy:3}}});
Object.assign(SAY_OK,{concert:['콘서트 가고 싶었어!','응원봉 챙겨서 가야지.','공연장 열기가 그리웠어!']});
Object.assign(SAY_NO,{concert:['오늘은 사람 많은 데 싫어.']});
NARR.concert=n=>`${ga(n)} 공연장에 가서 무대를 바라봤다. 🎤`;
KEY.splice(KEY.findIndex(k=>k[0]==='date'),0,['concert',/콘서트|공연\s*(보|관람|가)|페스티벌|라이브\s*(공연|보)|팬미팅|내한|응원봉\s*들/]);
for(const [sc,name] of [['cc_rap','gcc_rap'],['cc_idol','gcc_idol'],['cc_singer','gcc_singer'],['cc_fest','gcc_fest']])W3_MAP[name]={scene:sc,pose:'wave'};
const concertLine=(n,main,ticket)=>{
  const mate=S.partner?` 옆에서 ${S.married?'배우자':'연인'}가 손을 꼭 잡고 같이 흔들었다.`:'';
  return `${main}${ticket||''}${mate}`};
const luckyTicket=(txt0,txtWin)=>s=>{
  if(Math.random()<.25){addLog(`🎟️ ${txtWin} (행복 +3)`,'');applyFx({happy:3})}
  else if(Math.random()<.15){addLog(`🎟️ ${txt0}`,'')}
  if(s.partner)applyFx({happy:2,social:1});
  if(s.job&&['가수','래퍼','아이돌'].includes(s.job.title)){addLog('🎼 무대를 보며 영감이 떠올랐다. (스펙 +2)','');applyFx({spec:2})}
  s.concerts=(s.concerts||0)+1;
};
DETAIL.concert={title:'🎤 어떤 공연을 볼까요?',opts:()=>[
 {id:'rap',label:'🎤 래퍼 공연',desc:'붐뱁 비트에 몸을 맡겨요 · 행복 ++ · 돈 -12',kw:/래퍼|랩|힙합/,sc:'gcc_rap',fx:{happy:6,social:2,money:-12},lock:()=>S.money<12?'돈이 부족해요':null,
  text:n=>concertLine(n,`${ga(n)} 힙합 공연장에서 베이스가 가슴을 때리는 걸 느꼈다. 래퍼가 "다 같이 손 들어!"라고 외치자 공연장이 하나가 되어 뛰었다.`),after:luckyTicket('좋은 자리를 못 잡아 뒤에서 봤지만 열기는 충분했다.','앞줄 입장권에 당첨되어 래퍼와 눈이 마주쳤다!')},
 {id:'idol',label:'💖 아이돌 콘서트',desc:'응원봉의 바다 · 행복 +++ · 돈 -15',kw:/아이돌|팬미팅|응원봉/,sc:'gcc_idol',fx:{happy:8,social:3,money:-15},lock:()=>S.money<15?'돈이 부족해요':null,
  text:n=>concertLine(n,`${ga(n)} 응원봉을 흔들며 아이돌 콘서트를 즐겼다. 하늘에서 색종이가 쏟아지고, 떼창 속에서 목이 다 쉬었다.`),after:luckyTicket('피켓팅에 아슬아슬하게 실패해 취소표를 겨우 구했다. 그래도 직관은 직관이다.','피켓팅에 성공해 앞줄에서 봤다. 눈이 마주쳤다고 믿고 싶다!')},
 {id:'singer',label:'🎵 가수 콘서트',desc:'노래에 젖어요 · 멘탈 + · 돈 -12',kw:/가수|발라드|가수\s*콘서트/,sc:'gcc_singer',fx:{happy:6,mental:4,money:-12},lock:()=>S.money<12?'돈이 부족해요':null,
  text:n=>concertLine(n,`${ga(n)} 가수의 콘서트에서 휴대폰 불빛이 바다처럼 일렁이는 걸 봤다. 마지막 곡에서는 모두 한마음으로 따라 불렀다.`),after:luckyTicket('표를 늦게 구해 사이드 자리였지만 노래는 선명했다.','중앙 앞자리가 걸려 가수의 숨소리까지 들렸다!')},
 {id:'fest',label:'🎪 야외 페스티벌',desc:'노을 아래 떼창 · 인맥 + · 돈 -10',kw:/페스티벌|야외\s*공연/,sc:'gcc_fest',fx:{happy:6,social:4,money:-10},lock:()=>S.money<10?'돈이 부족해요':null,
  text:n=>concertLine(n,`${ga(n)} 야외 페스티벌에서 노을을 보며 뛰었다. 낯선 사람들과도 어깨동무를 하고 같이 노래했다.`),after:luckyTicket('비가 와서 우비를 입고 봤지만 오히려 추억이 됐다.','맨 앞줄 펜스를 잡고 아티스트와 하이파이브를 했다!')}
]};
/* 도감 */
DEX.push({id:'x:concert3',cat:'경험',ico:'🎤',name:'공연 덕후',rar:2,hint:'콘서트를 세 번 이상 관람하기',desc:'공연장의 열기를 잊지 못해 또 표를 끊었다.',prog:()=>[Math.min(3,S.concerts||0),3],test:()=>(S.concerts||0)>=3});
