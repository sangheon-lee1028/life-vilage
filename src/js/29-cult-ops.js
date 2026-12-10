/* ===== 교단 운영 2: 선택지마다 다른 장소 · 다른 선택 · 다른 결과 =====
 * 예전에는 포교·헌금·합숙·상담이 모두 숫자만 조금 달랐다. 이제:
 *  - 신도는 이름과 사연이 있는 사람이다 (S.lead.mem). 포교로 만나고, 상담으로 알게 되고, 헌금과 합숙으로 삶이 바뀐다.
 *  - 각 운영은 한 번 더 선택을 묻고, 고른 방법마다 장소·장면·위험·보상·후폭풍이 다르다.
 *  - 새 자원: 평판(rep, 경찰·여론을 누그러뜨림), 카리스마(charm, 포교·헌금 효율)
 * 사이비 교단 운영은 신도와 가족의 삶을 무너뜨리는 일로 그려지고, 길게 하면 파국이 온다. */
const CULT_NAMES=['민서','지훈','서연','도현','하은','준우','예진','태민','유나','재윤','소민','현우','다은','시우'];
const CULT_STORY=[
 {job:'취업준비생',story:'3년째 면접에서 떨어지고 있다',need:'인정',money:30,secret:'가족에게 합격했다고 거짓말을 했다'},
 {job:'이혼한 가장',story:'이혼 후 아이를 만나지 못한다',need:'가족',money:150,secret:'양육비를 밀렸다'},
 {job:'재수생',story:'시험을 앞두고 불안에 시달린다',need:'안정',money:20,secret:'공부를 거의 못 하고 있다'},
 {job:'간병하는 직장인',story:'아픈 어머니를 혼자 돌본다',need:'위로',money:80,secret:'몰래 퇴사를 고민 중이다'},
 {job:'폐업한 사장',story:'가게를 접고 빚이 남았다',need:'희망',money:120,secret:'사채를 썼다'},
 {job:'독거노인',story:'자식들이 연락하지 않는다',need:'사람',money:200,secret:'통장에 모아 둔 돈이 꽤 있다'},
 {job:'전역한 청년',story:'사회 적응이 어렵다',need:'소속',money:40,secret:'군대에서의 일로 악몽을 꾼다'},
 {job:'산후우울을 겪는 엄마',story:'아기를 돌보며 매일 지친다',need:'이해',money:60,secret:'남편에게 말 못 한 생각이 있다'},
 {job:'따돌림당한 학생',story:'학교에서 외톨이다',need:'친구',money:10,secret:'학교에 가지 않은 지 오래다'},
 {job:'사별한 노인',story:'배우자를 잃고 말수가 줄었다',need:'위안',money:160,secret:'아직 유품을 정리하지 못했다'}
];
function newMember(){const s=pick(CULT_STORY),taken=((S&&S.lead&&S.lead.mem)||[]).map(m=>m.n),free=CULT_NAMES.filter(x=>!taken.includes(x)),n=pick(free.length?free:CULT_NAMES);return {n,job:s.job,story:s.story,need:s.need,money:s.money,secret:s.secret,trust:30,dep:0,known:false,ruined:false}}
const mname=m=>`${m.n}(${m.job})`;
function leadInit(){const ld=S.lead;if(!ld)return null;ld.mem=ld.mem||[];if(ld.rep===undefined)ld.rep=0;if(ld.charm===undefined)ld.charm=10;return ld}
function leadWin(){return S.lead&&!['army','prison'].includes(S.stage)}
const playL=sc=>{V.act=sc;V.start=performance.now();V.until=V.start+SCENE_MS};
const clampv=(v,a,b)=>Math.max(a,Math.min(b,v));
function addMembers(k){const ld=leadInit(),out=[];for(let i=0;i<k;i++){const m=newMember();ld.mem.push(m);out.push(m)}ld.followers+=k;if(ld.mem.length>12)ld.mem=ld.mem.slice(-12);return out}
function activeMems(){return(S.lead&&S.lead.mem||[]).filter(m=>!m.ruined)}

/* ---------- 운영 메뉴 (선택지가 서로 다른 일이 되도록) ---------- */
DETAIL.cultlead={group:true,title:'🌑 교단 운영 (신도의 삶이 걸려 있어요)',opts:()=>[
 GOX('cultlead','📣 포교','새 신도를 만나요 · 방법마다 달라요','preach'),
 GOX('cultlead','💰 헌금 독려','돈이 모여요 · 누군가의 삶이 흔들려요','collect'),
 GOX('cultlead','🏕️ 합숙','충성심 · 이탈 · 가족 단절','camp'),
 GOX('cultlead','🧘 수련·집필','교주 본인의 카리스마와 마음','train'),
 GOX('cultlead','🗣️ 신도 상담','사연을 듣고 비밀을 알게 돼요','counsel',()=>activeMems().length?null:'아직 사연을 아는 신도가 없어요 (포교로 신도를 만나요)'),
 GOX('cultlead','🍲 돌봄·봉사','평판이 오르고 위험이 내려가요','care'),
 GOX('cultlead','🏳️ 교단 해산·자수','신도에게 피해를 돌려주고 책임져요','dissolve')]};

/* 말로 시킬 때 알아듣는 단어 */
function cultIdFromText(t){
  t=t||'';
  if(/해산|자수/.test(t))return 'dissolve';if(/상담|사연|고민/.test(t))return 'counsel';if(/돌봄|봉사|급식|병원비/.test(t))return 'care';
  if(/수련|집필|교리|기도|명상|묵상/.test(t))return 'train';if(/합숙|캠프|수양회/.test(t))return 'camp';if(/헌금|십일조|모금/.test(t))return 'collect';
  return 'preach';
}

/* ---------- 실행: 먼저 어떻게 할지 묻는다 ---------- */
function cultOps(id,L,n){
  const ld=leadInit();if(!ld)return;
  if(!id||!['preach','collect','camp','train','counsel','care','dissolve'].includes(id))id=cultIdFromText(S.cmdText);
  if(id==='dissolve'){const loss=Math.min(S.money,ld.fund);S.money-=loss;S.lead=null;S.job=null;S.stage='hunt';S.stageT=0;S.felony=true;applyFx({mental:-8,happy:-4});S.hist.push(`${S.year} 교단을 해산하고 자수했다`);L(`🏳️ 교단을 해산하고 신도들에게 피해를 돌려주기 위해 재산을 내놓았다. 스스로 자수했다. 모든 것을 잃었지만 더 큰 잘못은 멈췄다. (멘탈 -8, 행복 -4, -${loss}만원, 전과)`,'big');playL('police');return}
  if(id==='counsel'){
    const mems=activeMems();if(!mems.length){L('🗣️ 상담할 신도가 아직 없다. 먼저 사람을 만나야 한다.','ev');return}
    ld.cpick=ld.mem.indexOf(pick(mems));
  }
  if(id==='collect'&&activeMems().length===0)ld.cpick=-1;
  S.pending='cl_'+id;
  L(`${{preach:'📣 포교',collect:'💰 헌금 독려',camp:'🏕️ 합숙',train:'🧘 수련·집필',counsel:'🗣️ 신도 상담',care:'🍲 돌봄·봉사'}[id]}를 하려 한다. 어떤 방식으로 할까?`,'ev');
}
const cm=()=>{const ld=S.lead;return ld&&ld.cpick>=0?ld.mem[ld.cpick]:null};
const riskBump=(n)=>{const ld=S.lead;if(ld)ld.risk=Math.max(0,ld.risk+n)};

/* ---------- 선택창 ---------- */
CH.cl_preach={title:'📣 어디서 사람을 만날까?',text:s=>`새 신도를 얻는 길은 세 가지다. 어디서 시작할까? (현재 신도 ${s.lead?s.lead.followers:0}명)`,opts:[
 {id:'street',label:'🏙️ 대학가 거리 전도',desc:'청년들 · 반응은 가볍고 위험은 낮아요'},
 {id:'online',label:'📱 영상 설교 업로드',desc:'한꺼번에 많이 · 운이 좋으면 폭발, 악플과 주목도 ↑'},
 {id:'ward',label:'🏥 병원·쉼터 방문',desc:'적게 · 상처 입은 사람들이 깊이 따라요 (마음이 무거워요)'}]};
APPLY.cl_preach={
 street:()=>{const ld=leadInit(),k=ri(2,4),ms=addMembers(k);ld.charm=clampv(ld.charm+1,0,100);riskBump(2);applyFx({social:2,mental:-1});playL('campus');
  return `🏙️ 대학가 횡단보도 앞에서 설문 조사라며 말을 걸었다. 열 명 중 두세 명이 연락처를 남겼고, ${ms.map(mname).join(', ')}이(가) 모임에 나오기로 했다. 웃으며 인사하는 얼굴들 속에서 "이 사람들은 무엇을 잃을까" 하는 생각이 스쳤다. (신도 +${k}, 위험 +2)`},
 online:()=>{const ld=leadInit(),viral=Math.random()<.18,k=viral?ri(14,24):ri(3,8),ms=addMembers(Math.min(k,3));ld.followers+=k-ms.length;ld.charm=clampv(ld.charm+(viral?4:1),0,100);riskBump(viral?9:4);ld.rep=Math.max(0,ld.rep-(viral?4:1));applyFx({mental:viral?3:-2,happy:viral?4:0});playL('game');
  return viral?`📱 밤새 올린 설교 영상이 한 커뮤니티에서 퍼졌다. 댓글 창이 "이런 말을 해 주는 사람은 처음"이라는 글로 가득 찼고, 하루 만에 ${k}명이 가입을 문의했다. 그와 함께 의심하는 글도 늘기 시작했다. (신도 +${k}, 위험 +9, 평판 -4)`:`📱 영상 설교를 올렸다. 조회 수는 크지 않았지만 ${ms.map(mname).join(', ')} 등 ${k}명이 연락해 왔다. 악플 몇 개가 마음에 걸렸다. (신도 +${k}, 위험 +4, 멘탈 -2)`},
 ward:()=>{const ld=leadInit(),ms=addMembers(ri(1,2));ms.forEach(m=>{m.trust=55;m.dep=2});ld.rep=clampv(ld.rep+3,0,100);riskBump(1);applyFx({mental:-3,social:1});playL('hospital');
  return `🏥 병원 로비와 쉼터에서 가족을 간병하는 사람들 곁에 앉았다. ${ms.map(m=>`${mname(m)}은(는) ${m.story}`).join(' ')}. 따뜻한 말 한마디에 눈물을 보인 이들이 곧바로 마음을 열었다. 도와주고 싶은 마음과 이용하는 마음이 한 몸처럼 섞인 하루였다. (신도 +${ms.length}, 평판 +3, 멘탈 -3)`}
};
CH.cl_collect={title:'💰 어떻게 모을까?',text:s=>`교단 자금은 신도의 삶에서 나온다. 방법에 따라 대가가 다르다. (신도 ${s.lead?s.lead.followers:0}명 · 충성 ${s.lead?s.lead.loyalty:0})`,opts:[
 {id:'tithe',label:'📒 십일조를 권유한다',desc:'꾸준히 조금씩 · 충성 약간 ↓'},
 {id:'event',label:'💝 특별 감사 집회',desc:'큰 돈 · 위험 ↑ · 누군가 전 재산을 걸 수 있어요'},
 {id:'one',label:'🎯 부유한 신도 한 명을 집중 설득',desc:'한 명에게 큰 돈 · 그 사람의 삶이 무너져요',lock:s=>activeMems().length?null:'사연 있는 신도가 필요해요'}]};
APPLY.cl_collect={
 tithe:()=>{const ld=leadInit(),g=Math.round(ld.followers*ri(1,2)*(1+ld.charm/150));S.money+=g;ld.fund+=g;ld.loyalty=clampv(ld.loyalty-2,0,100);riskBump(2);applyFx({mental:-1});playL('cultsermon');
  return `📒 예배 끝에 "정성은 수입의 십분의 일"이라고 부드럽게 권했다. 매주 쌓이는 봉투가 조금씩 두꺼워졌다. 봉투를 내미는 손이 떨리던 신도는 못 본 척했다. (+${g}만원, 충성 -2, 위험 +2)`},
 event:()=>{const ld=leadInit(),g=Math.round(ld.followers*ri(3,6)*(1+ld.charm/120)),mems=activeMems();S.money+=g;ld.fund+=g;ld.loyalty=clampv(ld.loyalty-5,0,100);riskBump(8);ld.rep=Math.max(0,ld.rep-2);applyFx({mental:-4});playL('cultsermon');
  let extra='';if(mems.length&&Math.random()<.4){const m=pick(mems);m.ruined=true;m.money=0;ld.followers=Math.max(0,ld.followers-0);extra=` 그날 ${mname(m)}은(는) "${m.story}"는 사정을 안고도 가진 돈 전부를 봉투에 넣었다. 며칠 뒤 그가 월세를 내지 못해 쫓겨났다는 소식이 들렸다. (${m.n}의 삶이 무너졌다)`}
  return `💝 "감사의 밤" 집회에서 간증과 박수, 조명이 이어졌다. 사람들이 앞다투어 봉투를 올렸다. (+${g}만원, 충성 -5, 위험 +8, 평판 -2, 멘탈 -4)${extra}`},
 one:()=>{const ld=leadInit(),mems=activeMems().sort((a,b)=>b.money-a.money),m=mems[0],g=Math.round(m.money*ri(2,4)+ri(0,60));S.money+=g;ld.fund+=g;riskBump(7);ld.loyalty=clampv(ld.loyalty-3,0,100);m.ruined=true;applyFx({mental:-5});playL('cultrecruit');
  return `🎯 ${mname(m)}을(를) 따로 불렀다. "${m.story}", 그 마음을 다 알고 있다는 말로 시작해 하늘에 쌓는 재물 이야기로 이어 갔다. 그는 통장을 열었다. (+${g}만원, 위험 +7, 멘탈 -5) 그가 집을 잃고 가족과 연락이 끊겼다는 이야기를 나중에 들었다.`}
};
CH.cl_camp={title:'🏕️ 어떤 합숙을 열까?',text:s=>`합숙은 사람을 가깝게도, 갇히게도 만든다. (충성 ${s.lead?s.lead.loyalty:0} · 위험 ${s.lead?s.lead.risk:0})`,opts:[
 {id:'fast',label:'🕯️ 금식 기도 합숙',desc:'충성 ↑ · 몸이 상하는 사람이 나올 수 있어요'},
 {id:'bonding',label:'🔥 공동체 캠프 (노래·식사·대화)',desc:'충성 조금 ↑ · 위험은 낮고 분위기가 좋아요'},
 {id:'isolate',label:'🚪 외부 차단 집중 합숙',desc:'충성 크게 ↑ · 위험 크게 ↑ · 이탈자가 나올 수 있어요'}]};
APPLY.cl_camp={
 fast:()=>{const ld=leadInit(),ill=Math.random()<.2;ld.loyalty=clampv(ld.loyalty+10,0,100);riskBump(ill?9:3);ld.rep=Math.max(0,ld.rep-(ill?3:0));applyFx({mental:-2,health:-2});playL('temple');
  return ill?`🕯️ 사흘 금식 기도 중 한 신도가 쓰러져 병원으로 옮겨졌다. 의사의 "이 정도면 위험했다"는 말이 오래 귀에 남았다. 소문은 빠르게 퍼졌다. (충성 +10, 위험 +9, 평판 -3, 체력 -2)`:`🕯️ 말없이 촛불만 켠 채 사흘을 보냈다. 허기 속에서 신도들의 눈빛이 맑아졌다기보다 비어 갔다. (충성 +10, 위험 +3, 멘탈 -2)`},
 bonding:()=>{const ld=leadInit(),k=Math.random()<.5?ri(1,2):0;ld.loyalty=clampv(ld.loyalty+6,0,100);if(k)addMembers(k);riskBump(1);ld.rep=clampv(ld.rep+1,0,100);applyFx({happy:3,social:3});playL('mt');
  return `🔥 산자락 캠핑장에서 불을 피우고 노래하고 밥을 나눠 먹었다. 평범한 가족 캠프 같았고 신도들이 오랜만에 크게 웃었다. 그 웃음이 가짜가 아닌 것이 마음을 더 복잡하게 했다. (충성 +6, 평판 +1${k?`, 신도 +${k}(친구를 데려옴)`:''}, 행복 +3)`},
 isolate:()=>{const ld=leadInit(),flee=Math.random()<.35;ld.loyalty=clampv(ld.loyalty+18,0,100);riskBump(10);(S.kidsList||[]).forEach(k=>k.bond=Math.max(0,(k.bond||40)-6));applyFx({mental:-4});playL('cultsermon');
  let extra='';if(flee&&ld.followers>1){ld.followers-=1;riskBump(12);ld.rep=Math.max(0,ld.rep-4);extra=' 그러나 한 신도가 한밤에 창문으로 빠져나와 가족에게 이 사실을 알렸다. 가족들이 모임 앞에 찾아와 소란이 일었다. (신도 -1, 위험 +12, 평판 -4)'}
  return `🚪 휴대폰을 걷고 문을 잠근 채 일주일 합숙에 들어갔다. 사람들은 점점 서로에게만 말하게 되었고 바깥 이야기는 줄었다. (충성 +18, 위험 +10, 멘탈 -4)${extra}`}
};
CH.cl_train={title:'🧘 교주 본인은 무엇을 닦을까?',text:s=>`사람들이 믿는 것은 결국 교주의 이야기다. 카리스마 ${s.lead?s.lead.charm:0}`,opts:[
 {id:'doctrine',label:'📜 교리를 체계화해 글로 쓴다',desc:'스펙 ↑ · 카리스마 ↑ · 평판 조금 ↑'},
 {id:'vision',label:'✨ 신비 체험을 연출하는 법을 연습한다',desc:'카리스마 크게 ↑ · 위험 ↑ · 자기 속이 어두워져요'},
 {id:'retreat',label:'🏔️ 홀로 산에 올라 기도한다',desc:'멘탈 ↑ · 그동안 교단이 흔들려요 · 의심이 찾아올 수 있어요'}]};
APPLY.cl_train={
 doctrine:()=>{const ld=leadInit();ld.charm=clampv(ld.charm+4,0,100);ld.rep=clampv(ld.rep+2,0,100);applyFx({spec:3,mental:1});playL('study');
  return `📜 새벽까지 책상에 앉아 교리를 조목조목 정리했다. 말하기 쉬운 문장들이 쌓일수록 누군가를 설득하기 쉬워진다는 사실이 이상하게 서늘했다. (카리스마 +4, 평판 +2, 스펙 +3)`},
 vision:()=>{const ld=leadInit();ld.charm=clampv(ld.charm+8,0,100);riskBump(3);applyFx({mental:-3});playL('cultsermon');
  return `✨ 거울 앞에서 눈을 감고 "빛을 보았다"는 문장을 수십 번 연습했다. 목소리가 떨리는 법, 눈물이 맺히는 타이밍까지 다듬었다. 어느새 어디까지가 연기인지 헷갈렸다. (카리스마 +8, 위험 +3, 멘탈 -3)`},
 retreat:()=>{const ld=leadInit(),doubt=Math.random()<.4;applyFx({mental:4});ld.loyalty=clampv(ld.loyalty-2,0,100);if(ld.followers>1&&Math.random()<.3)ld.followers-=1;playL('templestay');
  if(doubt){applyFx({mental:-2});return `🏔️ 산 위에서 밤새 앉아 있었다. 바람 소리 속에서 문득 "나는 지금 무엇을 하고 있나" 하는 질문이 떠올랐다. 답은 없었다. 하지만 질문이 사라지지도 않았다. (멘탈 +2, 충성 -2)`}
  return `🏔️ 이틀 동안 산에서 홀로 기도했다. 마음은 잠시 고요해졌지만 내려오니 신도들의 연락이 쌓여 있었다. (멘탈 +4, 충성 -2)`}
};
CH.cl_counsel={title:'🗣️ 신도 상담',text:s=>{const m=cm();return m?`${mname(m)}이(가) 찾아왔다. "${m.story}." ${m.known?`(비밀: ${m.secret})`:''} 어떻게 이야기할까? (신뢰 ${Math.round(m.trust)} · 의존 ${m.dep})`:'상담할 신도가 없다.'},opts:[
 {id:'listen',label:'👂 진심으로 끝까지 들어 준다',desc:'신뢰 ↑ · 평판 ↑ · 비밀을 알게 돼요'},
 {id:'steer',label:'🪤 고민을 교리로 해석해 의존시킨다',desc:'충성 ↑ · 그 사람이 교단 밖에서 설 자리를 잃어요'},
 {id:'leverage',label:'🗝️ 알게 된 비밀을 이용해 약점을 쥔다',desc:'큰 돈과 충성 · 위험 크게 ↑ · 마음이 무거워져요',lock:s=>{const m=cm();return m&&m.known?null:'먼저 이 신도의 비밀을 알아야 해요 (진심으로 들어 주기)'}}]};
APPLY.cl_counsel={
 listen:()=>{const ld=leadInit(),m=cm();if(!m)return '아무도 오지 않았다.';m.trust=clampv(m.trust+18,0,100);m.known=true;ld.rep=clampv(ld.rep+2,0,100);riskBump(-2);applyFx({mental:3,social:1});playL('cultrecruit');
  return `🗣️ ${m.n}의 이야기를 끊지 않고 끝까지 들었다. 한참 말없이 울던 그가 겨우 털어놓았다. "${m.secret}." 그 비밀이 지금은 따뜻한 위로의 문 같았지만, 동시에 쥐고 있는 칼이 되어 버렸다는 걸 알았다. (신뢰 +18, 평판 +2, 위험 -2, 멘탈 +3)`},
 steer:()=>{const ld=leadInit(),m=cm();if(!m)return '아무도 오지 않았다.';m.dep+=2;m.trust=clampv(m.trust+8,0,100);ld.loyalty=clampv(ld.loyalty+8,0,100);riskBump(3);applyFx({mental:-2});playL('cultrecruit');
  return `🪤 ${m.n}의 "${m.story}"는 이야기를 "불신이 만든 시련"이라고 풀어 주었다. 그는 가족과 친구에게서 조금씩 멀어졌고, 점점 모든 판단을 나에게 묻기 시작했다. (충성 +8, 위험 +3, 멘탈 -2)`},
 leverage:()=>{const ld=leadInit(),m=cm();if(!m)return '아무도 오지 않았다.';const g=Math.round(ri(80,260)+m.money);S.money+=g;ld.fund+=g;ld.loyalty=clampv(ld.loyalty+12,0,100);riskBump(10);m.ruined=true;applyFx({mental:-6});playL('cultrecruit');
  return `🗝️ "당신의 비밀(${m.secret})을 다 알고 있다"는 말은 하지 않고 눈빛으로만 전했다. ${m.n}은(는) 아무 말 없이 봉투를 내밀었다. 그날부터 그의 눈은 나를 피했다. (+${g}만원, 충성 +12, 위험 +10, 멘탈 -6)`}
};
CH.cl_care={title:'🍲 어떤 돌봄을 할까?',text:s=>`교단의 평판은 위험을 덮어 준다. 하지만 돈과 마음이 든다. (평판 ${s.lead?s.lead.rep||0:0} · 위험 ${s.lead?s.lead.risk:0})`,opts:[
 {id:'meal',label:'🍲 무료 급식·밥차',desc:'평판 ↑ · 위험 ↓ · 약간 비용 · 새 얼굴이 올 수 있어요'},
 {id:'hospital',label:'🩺 아픈 신도의 병원비를 대 준다',desc:'큰 비용 · 그 신도의 충성이 깊어져요',lock:s=>activeMems().length?null:'신도가 필요해요'},
 {id:'mediate',label:'👨‍👩‍👧 신도와 가족 사이를 화해시킨다',desc:'위험 크게 ↓ · 평판 ↑ · 충성은 조금 ↓'}]};
APPLY.cl_care={
 meal:()=>{const ld=leadInit(),cost=ri(30,70),k=Math.random()<.4?1:0;S.money=Math.max(0,S.money-cost);ld.fund=Math.max(0,ld.fund-cost);ld.rep=clampv(ld.rep+6,0,100);riskBump(-3);if(k)addMembers(1);applyFx({mental:3,happy:2});playL('serving');
  return `🍲 신도들과 큰 솥에 국을 끓여 역 앞에서 나눠 주었다. 줄 선 사람들이 "고맙다"고 했다. 이 순간만큼은 어떤 계산도 없이 순수하게 기뻤다. (-${cost}만원, 평판 +6, 위험 -3, 멘탈 +3${k?', 신도 +1':''})`},
 hospital:()=>{const ld=leadInit(),m=pick(activeMems()),cost=ri(100,300);S.money=Math.max(0,S.money-cost);ld.fund=Math.max(0,ld.fund-cost);m.trust=clampv(m.trust+25,0,100);m.dep+=1;ld.rep=clampv(ld.rep+3,0,100);riskBump(-4);ld.loyalty=clampv(ld.loyalty+6,0,100);applyFx({mental:2});playL('hospital');
  return `🩺 병원비 때문에 치료를 미루던 ${mname(m)}의 수술비를 대신 내 주었다. 병실에서 손을 잡고 우는 그를 보며 이 돈이 어디서 왔는지 잠시 잊었다. (-${cost}만원, 평판 +3, 충성 +6, 위험 -4)`},
 mediate:()=>{const ld=leadInit(),mems=activeMems(),m=mems.length?pick(mems):null;riskBump(-8);ld.rep=clampv(ld.rep+5,0,100);ld.loyalty=clampv(ld.loyalty-3,0,100);applyFx({mental:3,happy:2});playL('familytalk');
  return `👨‍👩‍👧 ${m?mname(m)+'의':'한 신도의'} 가족을 직접 찾아가 오해를 풀어 주었다. 가족과 마주 앉은 신도가 오랜만에 활짝 웃었다. 교단에 의지하는 마음은 조금 줄었지만 손에 쥔 것은 사람 사이의 신뢰였다. (위험 -8, 평판 +5, 충성 -3, 멘탈 +3)`}
};
/* 운영 후폭풍: 평판이 높으면 신고가 덜 일어난다 (clergyUpkeep 가 참조) */
const cultHeat=ld=>Math.max(0,(ld.risk||0)-(ld.rep||0)*.35);

/* ---------- 마을에는 행동 메뉴가 없어서, 운영은 가끔 뜨는 선택창으로 한다 (두세 번에 한 번) ---------- */
CH.cl_week={title:'🌑 교단, 이번에는 무엇을 할까?',grid:2,text:s=>{const l=s.lead||{};return `"${l.name||'교단'}" · 신도 ${l.followers||0}명 · 충성 ${l.loyalty||0} · 위험 ${l.risk||0} · 평판 ${l.rep||0}.${(l.loyalty||0)<35?' 충성이 30 아래로 떨어지면 신도들이 떠나요.':''}${cultHeat(l)>25?' 경찰 수사가 가까워지고 있어요.':''}`},opts:[
 {id:'preach',label:'📣 포교',desc:'새 신도를 만나요'},
 {id:'collect',label:'💰 헌금 독려',desc:'돈이 모여요 · 누군가의 삶이 흔들려요'},
 {id:'camp',label:'🏕️ 합숙',desc:'충성 ↑ · 위험 ↑'},
 {id:'counsel',label:'🗣️ 신도 상담',desc:'사연을 듣고 비밀을 알게 돼요',lock:s=>activeMems().length?null:'아직 사연을 아는 신도가 없어요'},
 {id:'care',label:'🍲 돌봄·봉사',desc:'평판 ↑ · 위험 ↓'},
 {id:'train',label:'🧘 수련·집필',desc:'교주 본인의 카리스마를 키워요'},
 {id:'pass',label:'🛋️ 그냥 둔다',desc:'이번에는 아무것도 벌이지 않아요'}]};
APPLY.cl_week={pass:()=>'이번에는 아무 일도 벌이지 않고 지켜보기로 했다.'};
for(const id of ['preach','collect','camp','counsel','care','train'])APPLY.cl_week[id]=()=>{if(S.lead)cultOps(id,(x,c)=>addLog(x,c));return null};
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(!S||S.over||S.dead||S.pending||!S.lead||['prison','army'].includes(S.stage))return r;
      if(S.clCool>0){S.clCool--;return r}
      if(Math.random()<.6){S.pending='cl_week';S.clCool=2}
    }catch(e){console.warn('[교단 선택]',e)}
    return r;
  };
})();
