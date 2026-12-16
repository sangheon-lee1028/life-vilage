/* ===== 정치·성직: 같은 '활동'도 무엇을 하느냐에 따라 전혀 다른 하루가 된다 =====
 * 정치: 정당 선택 · 정책 연구 · 선거 캠프 · 출마(선거 전략) · 의정 활동
 * 성직: 목회 활동(설교·심방·상담·봉사) · 수행(참선·108배·울력·탁발)
 * 늘 "이번엔 쉬어 가기"가 하나는 있다. 결과는 묘사 없이 여파로만 전한다. */
/* ===================== 성직 ===================== */
function clMomentStart(id,L,c){
  if(id==='pduty'&&c.path==='pastor'){S.pending='cl_pduty';L('🙏 이번 주 목회는 무엇에 마음을 쏟을까?','ev');return true}
  if(id==='zen'&&c.path==='monk'){S.pending='cl_zen';L('🧘 오늘의 수행은 무엇으로 이어 갈까?','ev');return true}
  return false;
}
const _cc=()=>clS(S);
CH.cl_pduty={title:'🙏 이번 주 목회',text:s=>'목회의 일은 설교대 위보다 아래에 더 많아요.',opts:[
 {id:'sermon',label:'📖 설교를 깊이 준비한다',desc:'멘탈 ↑ · 교회에서 말씀이 전해져요'},
 {id:'visit',label:'🏥 아픈 성도를 심방한다',desc:'인맥 ↑ · 행복 ↑ · 병원과 가정을 돌아요'},
 {id:'counsel',label:'🕯️ 지친 성도를 상담한다',desc:'마음이 무거워도 큰 위로가 돼요'},
 {id:'serve',label:'🍲 이웃을 위한 봉사·나눔',desc:'-10만원 · 행복 ↑ · 지역 인맥 ↑'},
 {id:'rest',label:'🚪 하루 쉬며 기도한다',desc:'몸과 마음을 돌봐요'}]};
APPLY.cl_pduty={
 sermon:()=>{_cc().cap=(_cc().cap||0)+3;applyFx({mental:3,spec:1});playD('pulpit');return '📖 새벽부터 본문을 읽고 설교 원고를 고쳐 썼다. 주일에 말씀을 전하자 몇몇 성도의 눈이 촉촉해졌다. (멘탈 +3, 스펙 +1)'},
 visit:()=>{_cc().cap=(_cc().cap||0)+3;applyFx({social:4,happy:3});playD('hospital');return '🏥 병원 침대 옆에서 손을 잡고 기도했다. 어르신이 "와 줘서 고마워요"라며 웃으셨다. (인맥 +4, 행복 +3)'},
 counsel:()=>{_cc().cap=(_cc().cap||0)+3;applyFx({mental:-2,happy:3,social:2});playD('counseling');return '🕯️ 직장을 잃은 성도의 이야기를 두 시간 동안 들었다. 해결책은 없었지만 돌아갈 때 그의 어깨가 조금 가벼워 보였다. (멘탈 -2, 행복 +3, 인맥 +2)'},
 serve:()=>{_cc().cap=(_cc().cap||0)+3;loseMoney(10);applyFx({happy:4,social:3});playD('festival');return '🍲 교회 마당에서 이웃들과 국밥을 나눴다. 줄을 선 어르신들의 웃음이 따뜻한 김처럼 퍼졌다. (행복 +4, 인맥 +3, -10만원)'},
 rest:()=>{applyFx({health:2,mental:3});playD('church');return '🚪 빈 예배당에 혼자 앉아 조용히 기도했다. 아무 말 없이 있는 시간이 가장 큰 기도였다. (체력 +2, 멘탈 +3)'}
};
CH.cl_zen={title:'🧘 오늘의 수행',text:s=>'수행의 방식은 여럿이고 각자의 맛이 달라요.',opts:[
 {id:'seon',label:'🧘 선방에서 참선한다',desc:'멘탈 ↑↑ · 다리가 저려요'},
 {id:'bow',label:'🙇 108배를 올린다',desc:'체력 ↓ · 멘탈 ↑ · 땀에 젖어요'},
 {id:'work',label:'🧹 울력(대중 노동)에 나선다',desc:'인맥 ↑ · 몸을 움직이며 마음을 비워요'},
 {id:'beg',label:'🍚 탁발·공양 나눔에 나선다',desc:'인맥 ↑ · 세상과 맞닿아요'},
 {id:'rest',label:'🚪 차 한 잔으로 쉬어 간다',desc:'작은 쉼'}]};
APPLY.cl_zen={
 seon:()=>{_cc().cap=(_cc().cap||0)+4;applyFx({mental:5,health:-1,social:-1});playD('zenhall');return '🧘 선방 방석에 앉아 숨을 헤아렸다. 처음엔 다리가 저렸지만 어느 순간 생각이 잠잠해졌다. 죽비 소리가 맑게 울렸다. (멘탈 +5, 체력 -1)'},
 bow:()=>{_cc().cap=(_cc().cap||0)+3;applyFx({mental:3,health:-1});playD('temple');return '🙇 새벽 법당에서 108배를 올렸다. 마지막 절을 마치자 온몸이 땀에 젖고 마음이 가벼워졌다. (멘탈 +3, 체력 -1)'},
 work:()=>{_cc().cap=(_cc().cap||0)+3;applyFx({social:3,health:1,mental:2});playD('lantern');return '🧹 대중 스님들과 마당을 쓸고 배추를 다듬었다. 말없이 같이 일하는 시간이 이상하게 든든했다. (인맥 +3, 체력 +1, 멘탈 +2)'},
 beg:()=>{_cc().cap=(_cc().cap||0)+3;applyFx({social:4,mental:2});playD('park');return '🍚 마을로 내려가 공양미를 나누고 사람들의 사연을 들었다. 합장하는 손들이 많았다. (인맥 +4, 멘탈 +2)'},
 rest:()=>{applyFx({mental:2,health:1});playD('lantern');return '🚪 툇마루에 앉아 차를 마셨다. 바람 소리만으로 충분한 하루였다. (멘탈 +2, 체력 +1)'}
};
