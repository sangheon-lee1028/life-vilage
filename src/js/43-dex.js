/* ===== 📖 인생 도감 =====
 * 평범하지 않은 길을 걸으면 도감 칸이 채워진다. 도감은 새 인생을 뽑아도 사라지지 않고(브라우저에 저장) 쌓인다.
 * 칸은 직업 루트 · 돈과 성공 · 어두운 길 · 특별한 순간으로 나뉜다. 아직 못 채운 칸은 ???와 힌트만 보인다. */
const DEX_KEY='life_dex_v1';
const dexLoad=()=>{try{return JSON.parse(localStorage.getItem(DEX_KEY)||'{}')}catch(e){return {}}};
const dexSave=d=>{try{localStorage.setItem(DEX_KEY,JSON.stringify(d))}catch(e){}};
const JT=t=>()=>S.job&&S.job.title===t;
const dj=(t,ico,rar,hint,desc)=>({id:'job:'+t,cat:'직업',ico,name:t,rar,hint,desc,test:JT(t)});
const wealth=()=>S.money+(S.stk?S.stk.val:0);
const DEX=[
 dj('의사','🩺',3,'의학 계열 시험을 통과한 길','의대 입시와 긴 수련을 버텨 흰 가운을 입었다.'),
 dj('약사','💊',2,'약학 계열 시험을 통과한 길','동네 사람들의 건강을 지키는 약사가 되었다.'),
 dj('간호사','💉',2,'간호 계열에서 나가는 길','3교대도 사명감으로 버티는 간호사가 되었다.'),
 dj('변호사','⚖️',3,'긴 장기전을 거치는 시험','법정에서 약자의 편에 서는 변호사가 되었다.'),
 dj('회계사','📊',2,'숫자와 시험의 길','숫자로 회사를 지키는 회계사가 되었다.'),
 dj('공무원','🏛️',1,'안정을 택하는 길','공무원 시험에 합격해 안정된 삶을 시작했다.'),
 dj('교사','📚',1,'교단에 서는 길','임용시험을 통과해 교사가 되었다.'),
 dj('개발자','💻',1,'컴퓨터 계열 취업','세상을 움직이는 코드를 쓰는 개발자가 되었다.'),
 dj('연구원','🔬',1,'이공계 연구의 길','연구실의 불빛이 미래를 밝히는 연구원이 되었다.'),
 dj('기자','📰',1,'글로 세상을 보는 길','펜으로 세상을 기록하는 기자가 되었다.'),
 dj('항공 승무원','✈️',2,'하늘을 일터로 삼는 길','구름 위를 일터로 삼는 승무원이 되었다.'),
 dj('트레이너','💪',1,'몸으로 먹고사는 길','사람들의 몸을 단련시켜 주는 트레이너가 되었다.'),
 dj('금융인','💼',2,'숫자의 세계','금융권에서 큰돈을 다루는 금융인이 되었다.'),
 dj('화가','🎨',3,'예체능에서 화가로 데뷔하는 길','개인전을 열고 그림으로 이름을 알린 화가가 되었다.'),
 dj('소설가','✍️',3,'예체능에서 소설가로 데뷔하는 길','자기 이야기로 독자를 울리는 소설가가 되었다.'),
 dj('사진작가','📷',3,'예체능에서 사진작가로 데뷔하는 길','셔터 한 번으로 한 장면을 영원히 남기는 사진작가가 되었다.'),
 dj('가수','🎤',3,'예체능에서 가수로 데뷔하는 길','무대 위 스포트라이트 아래서 노래하는 가수가 되었다.'),
 dj('래퍼','🎧',3,'예체능에서 래퍼로 데뷔하는 길','마이크를 잡고 자기 이야기를 뱉는 래퍼가 되었다.'),
 dj('프로게이머','🎮',3,'게임에 인생을 건 길','대회 무대에 오른 프로게이머가 되었다.'),
 dj('축구선수','⚽',3,'운동에 인생을 건 길','경기장에서 함성을 듣는 축구선수가 되었다.'),
 dj('야구선수','⚾',3,'운동에 인생을 건 길','야구장 마운드에 선 야구선수가 되었다.'),
 dj('농구선수','🏀',3,'운동에 인생을 건 길','코트를 누비는 농구선수가 되었다.'),
 dj('수영선수','🏊',3,'운동에 인생을 건 길','레인을 가르는 수영선수가 되었다.'),
 {id:'pastor',cat:'직업',ico:'✝️',name:'목사님',rar:3,hint:'신학 공부와 소명의 길',desc:'소명을 따라 교회를 섬기는 목회자가 되었다.',test:()=>S.job&&['목사','담임 목사'].includes(S.job.title)},
 {id:'monk',cat:'직업',ico:'🛕',name:'승려',rar:3,hint:'산사에서 시작되는 길',desc:'세속의 소란을 뒤로하고 고요한 정진의 길을 걷는 승려가 되었다.',test:()=>S.job&&S.job.tier==='수행'},
 {id:'councilor',cat:'직업',ico:'🗳️',name:'지방의원',rar:3,hint:'정당 활동에서 시작하는 길',desc:'지역의 목소리를 전하는 정치인이 되었다.',test:JT('지방의원')},
 {id:'assembly',cat:'직업',ico:'🏛️',name:'국회의원',rar:4,hint:'정치의 정점에 가까운 길',desc:'금배지를 달고 국정의 한복판에 섰다.',test:JT('국회의원')},
 {id:'president',cat:'직업',ico:'👑',name:'대통령',rar:4,hint:'정치 루트의 끝, 아주 드문 일',desc:'긴 정치 인생 끝에 대통령에 당선되었다.',test:()=>!!S.presWin},
 {id:'cult',cat:'어두운 길',ico:'🌑',name:'사이비 교단의 교주',rar:4,hint:'어두운 종교 루트',desc:'신도들의 삶 위에 선 위태로운 교주가 되었다.',test:()=>(S.job&&S.job.title==='교주')||!!S.lead},
 {id:'rich1',cat:'돈·성공',ico:'💰',name:'자산 1억',rar:2,hint:'자산이 1억 원을 넘기면',desc:'통장 잔고와 투자 평가금이 1억 원을 넘었다.',test:()=>wealth()>=10000},
 {id:'rich5',cat:'돈·성공',ico:'💎',name:'자산 5억',rar:3,hint:'자산이 5억 원을 넘기면',desc:'또래들은 상상도 못 할 자산을 쌓았다.',test:()=>wealth()>=50000},
 {id:'rich10',cat:'돈·성공',ico:'🏦',name:'10억 부자',rar:4,hint:'돈 10억 이상 벌기',desc:'자산 10억 원을 돌파했다. 흔치 않은 성공이다.',test:()=>wealth()>=100000},
 {id:'chaebol',cat:'돈·성공',ico:'🏙️',name:'그룹 총수 (재벌)',rar:4,hint:'사업을 키워 그룹을 세우면',desc:'계열사를 거느린 그룹의 총수가 되었다.',test:()=>!!(S.biz&&S.biz.group)},
 {id:'franchise',cat:'돈·성공',ico:'🏬',name:'3호점 사장님',rar:2,hint:'가게를 여러 곳으로 넓히면',desc:'분점을 늘려 사업가의 길로 들어섰다.',test:()=>!!(S.biz&&(S.biz.branches||1)>=3)},
 {id:'stock200',cat:'돈·성공',ico:'📈',name:'주식 대박',rar:3,hint:'투자로 원금의 세 배를 만들면',desc:'주식 평가금이 원금의 세 배가 되었다.',test:()=>!!(S.stk&&S.stk.cost>=50&&S.stk.val>=S.stk.cost*3)},
 {id:'sf',cat:'특별',ico:'🦅',name:'특수부대 지원자',rar:2,hint:'신체 능력이 좋을 때 열리는 군대 길',desc:'혹독한 선발을 거쳐 특수부대에 들어갔다.',test:()=>S.armyType==='sf'||(S.hist||[]).some(h=>/특수부대 지원/.test(h))},
 {id:'sf_medal',cat:'특별',ico:'🎖️',name:'무공훈장',rar:4,hint:'특수부대의 실전 임무를 성공하면',desc:'적지 침투 작전을 완수하고 훈장을 받았다.',test:()=>!!S.medal},
 {id:'prison',cat:'어두운 길',ico:'⛓️',name:'수감 경험',rar:3,hint:'큰 잘못의 대가',desc:'교도소의 철문 안에서 시간을 보냈다.',test:()=>S.stage==='prison'||(S.hist||[]).some(h=>/수감|형을 받/.test(h))},
 {id:'reform',cat:'어두운 길',ico:'🕊️',name:'새 사람이 되다',rar:3,hint:'전과를 딛고 다시 일어서기',desc:'과거를 딛고 낙인을 지워 냈다.',test:()=>(S.reformN||0)>=3&&!S.felony&&(S.crimeRec||0)>0},
 {id:'depress',cat:'어두운 길',ico:'🌧️',name:'우울을 지나서',rar:2,hint:'마음이 무너졌던 시간',desc:'우울과 번아웃의 시간을 지나왔다.',test:()=>!!(S.seen&&(S.seen.depression||S.seen.burnout))},
 {id:'crisis_end',cat:'어두운 길',ico:'🕯️',name:'삶의 끝에서',rar:1,hint:'아주 어두운 선택',desc:'이 기록은 자랑이 아니라 아픔이다. 힘들다면 혼자 견디지 말고 자살예방상담전화 109(24시간) 또는 정신건강 위기상담 1577-0199로 연락해 주세요.',test:()=>S.dead==='self'||S.dead==='crisis'},
 {id:'married',cat:'특별',ico:'💍',name:'결혼',rar:1,hint:'평생을 약속하기',desc:'평생을 함께할 사람과 결혼했다.',test:()=>!!S.married},
 {id:'parent',cat:'특별',ico:'👶',name:'부모가 되다',rar:1,hint:'새 생명을 맞이하기',desc:'아이를 품에 안았다.',test:()=>!!(S.kidsList&&S.kidsList.length)},
 {id:'pet',cat:'특별',ico:'🐶',name:'평생의 반려',rar:2,hint:'반려동물과 깊이 정 들기',desc:'반려동물과 서로에게 없어서는 안 될 사이가 되었다.',test:()=>!!(S.pet&&S.pet.bond>=80)},
 {id:'abroad',cat:'특별',ico:'🌏',name:'해외 유학·워홀',rar:2,hint:'대학생이 먼 곳으로 떠날 때',desc:'낯선 땅에서 새 세상을 배웠다.',test:()=>(S.hist||[]).some(h=>/교환학생|어학연수|워킹홀리데이/.test(h))},
 {id:'car',cat:'특별',ico:'🚗',name:'첫 차',rar:1,hint:'면허를 따고 차를 사면',desc:'내 이름으로 된 첫 차를 가졌다.',test:()=>!!S.car},
 {id:'mbti',cat:'특별',ico:'🧩',name:'MBTI 열풍의 주인공',rar:1,hint:'20살 무렵 유행하는 이야기',desc:'모두가 MBTI를 묻던 시절을 함께 지났다.',test:()=>!!(S.flags&&S.flags.mbtiFad)},
 {id:'bestfriend',cat:'특별',ico:'🤝',name:'평생 절친',rar:2,hint:'마음을 터놓는 친구가 생기면',desc:'평생 갈 절친이 생겼다.',test:()=>!!S.bff}
];
const DEX_COLOR={1:'#9aa0aa',2:'#5aa0e8',3:'#b07aea',4:'#f0c040',5:'#ff6b8a'};
function dexToast(e){
  try{const t=document.createElement('div');t.className='dextoast';t.innerHTML=`<b>📖 도감 등록!</b><span>${e.ico} ${e.name}</span>`;document.body.appendChild(t);setTimeout(()=>t.classList.add('on'),30);setTimeout(()=>{t.classList.remove('on');setTimeout(()=>t.remove(),400)},3400)}catch(x){}
}
function dexUnlock(e){
  const d=dexLoad();if(d[e.id])return;
  d[e.id]={y:S.year,a:S.year-2000,n:S.name,at:Date.now()};dexSave(d);
  (S.dexNew=S.dexNew||[]).push(e.id);
  try{addLog(`📖 도감에 새로 등록되었다: ${e.ico} ${e.name}`,'big')}catch(x){}
  dexToast(e);
}
function dexScan(){
  if(!S||!S.name)return;
  try{dexMeta()}catch(x){}
  const d=dexLoad();
  for(const e of DEX){if(d[e.id])continue;let ok=false;try{ok=!!e.test()}catch(x){}if(ok)dexUnlock(e)}
}
/* ---- 도감 화면 (v2): 칭호 · 희귀도 필터 · 검색 · 상세 보기 · 수집 진행도 ---- */
const DEX_RN=['','일반','희귀','영웅','전설','신화'];
const DEX_CATS=['전체','직업','돈·성공','어두운 길','특별','경험','수집'];
const DEX_META_KEY='life_dex_meta_v1';
let _dexMeta=null;
const metaLoad=()=>{if(_dexMeta)return _dexMeta;let m={};try{m=JSON.parse(localStorage.getItem(DEX_META_KEY)||'{}')}catch(e){}m.seen=m.seen||{};m.jobs=m.jobs||{};m.lives=m.lives||0;return _dexMeta=m};
const metaSave=()=>{try{localStorage.setItem(DEX_META_KEY,JSON.stringify(_dexMeta))}catch(e){}};
/* 여러 번의 인생에 걸쳐 겪은 장면 · 직업을 모아 둔다 (수집 칸에 쓴다) */
function dexMeta(){
  if(!S||!S.name)return;const m=metaLoad();let ch=false;
  for(const k of Object.keys(S.seen||{}))if(!m.seen[k]){m.seen[k]=1;ch=true}
  const t=S.job&&S.job.title;if(t&&!m.jobs[t]){m.jobs[t]=1;ch=true}
  if(ch)metaSave();
}
const metaSeen=ids=>{const m=metaLoad();return ids.filter(i=>m.seen[i]||(S&&S.seen&&S.seen[i])).length};
const metaJobs=()=>Object.keys(metaLoad().jobs).filter(t=>!(typeof GONE_JOBS!=='undefined'&&GONE_JOBS.has(t))).length;
const dexTitle=p=>p>=100?'인생의 전설':p>=75?'도감 박사':p>=50?'인생 탐험가':p>=25?'삶의 수집가':p>=10?'호기심 많은 구경꾼':'새내기 관찰자';
let dexTab='전체',dexRar=0,dexFilter='all',dexQ='',dexSel=null;
function dexOpen(){
  let ov=document.getElementById('dexov');
  if(!ov){ov=document.createElement('div');ov.id='dexov';document.body.appendChild(ov);
    ov.addEventListener('click',ev=>{
      if(ev.target===ov||ev.target.closest('[data-dexclose]')){ov.hidden=true;return}
      const t=ev.target.closest('[data-dextab]');if(t){dexTab=t.dataset.dextab;dexSel=null;dexDraw();return}
      const r=ev.target.closest('[data-dexrar]');if(r){const v=+r.dataset.dexrar;dexRar=dexRar===v?0:v;dexDraw();return}
      const f=ev.target.closest('[data-dexf]');if(f){dexFilter=f.dataset.dexf;dexDraw();return}
      const c=ev.target.closest('[data-dexcard]');if(c){dexSel=c.dataset.dexcard;dexDraw();return}
      if(ev.target.closest('[data-dexback]')){dexSel=null;dexDraw()}
    });
    ov.addEventListener('input',ev=>{if(ev.target.id==='dxq'){dexQ=ev.target.value;const g=document.getElementById('dxgrid');if(g)g.innerHTML=dexGrid()}});
  }
  ov.hidden=false;dexSel=null;dexDraw();
}
function dexProg(e){try{return e.prog?e.prog():null}catch(x){return null}}
function dexGrid(){
  const d=dexLoad(),nw=new Set(S&&S.dexNew||[]),q=dexQ.trim();
  const list=DEX.filter(e=>(dexTab==='전체'||e.cat===dexTab)&&(!dexRar||e.rar===dexRar)&&(dexFilter==='all'||(dexFilter==='have')===!!d[e.id])&&(!q||(d[e.id]&&(e.name+e.desc).includes(q))||e.hint.includes(q)||(d[e.id]&&e.name.includes(q)))).sort((a,b)=>(!!d[b.id])-(!!d[a.id])||b.rar-a.rar);
  if(!list.length)return '<p class="dxempty">조건에 맞는 칸이 없어요.</p>';
  return list.map(e=>{const u=d[e.id],col=DEX_COLOR[e.rar],p=dexProg(e),bar=p?`<div class="dxp"><i style="width:${Math.min(100,Math.round(p[0]/p[1]*100))}%"></i></div><small>${p[0]} / ${p[1]}</small>`:'';
    return u?`<button type="button" class="dxc on r${e.rar}" data-dexcard="${e.id}" style="--rc:${col}">${nw.has(e.id)?'<i class="dxnew">NEW</i>':''}<div class="dxico">${e.ico}</div><b>${e.name}</b><span class="dxr">${DEX_RN[e.rar]} ${'★'.repeat(e.rar)}</span><p>${e.desc}</p></button>`:`<button type="button" class="dxc r${e.rar}" data-dexcard="${e.id}" style="--rc:${col}"><div class="dxico lock">❔</div><b>???</b><span class="dxr">${DEX_RN[e.rar]} ${'★'.repeat(e.rar)}</span><p>${e.hint}</p>${bar}</button>`}).join('');
}
function dexDetail(){
  const e=DEX.find(x=>x.id===dexSel);if(!e)return '';
  const d=dexLoad(),u=d[e.id],col=DEX_COLOR[e.rar],p=dexProg(e);
  const cnt=Object.keys(d).length,order=u?Object.values(d).filter(x=>x.at<=u.at).length:0;
  return `<div class="dxdet" style="--rc:${col}"><button type="button" class="tb" data-dexback>← 목록</button>
   <div class="dxbig ${u?'on':''}">${u?e.ico:'❔'}</div><h3>${u?e.name:'???'}</h3><div class="dxr big">${DEX_RN[e.rar]} ${'★'.repeat(e.rar)} · ${e.cat}</div>
   <p class="dxdesc">${u?e.desc:'아직 발견하지 못한 칸이에요.'}</p>
   <div class="dxhint"><b>🔎 도전 힌트</b><span>${e.hint}</span></div>
   ${p?`<div class="dxhint"><b>📊 진행도</b><span>${p[0]} / ${p[1]}</span></div><div class="dxp big"><i style="width:${Math.min(100,Math.round(p[0]/p[1]*100))}%"></i></div>`:''}
   ${u?`<div class="dxrec">📅 ${u.y}년 · ${u.a}세 · ${u.n||'이름 없음'}의 인생에서<br>${order}번째로 등록한 칸 (전체 ${cnt}칸 중)</div>`:''}</div>`;
}
function dexDraw(){
  const ov=document.getElementById('dexov');if(!ov)return;
  const d=dexLoad(),have=DEX.filter(e=>d[e.id]).length,pct=Math.round(have/DEX.length*100),m=metaLoad();
  const rc=[1,2,3,4,5].map(r=>{const all=DEX.filter(e=>e.rar===r),h=all.filter(e=>d[e.id]).length;return `<button type="button" class="dxchip${dexRar===r?' on':''}" data-dexrar="${r}" style="--rc:${DEX_COLOR[r]}">${DEX_RN[r]} ${h}/${all.length}</button>`}).join('');
  const tabs=DEX_CATS.map(c=>{const all=c==='전체'?DEX:DEX.filter(e=>e.cat===c);if(c!=='전체'&&!all.length)return '';const h=all.filter(e=>d[e.id]).length;return `<button class="tb${c===dexTab?' on':''}" data-dextab="${c}" type="button">${c} <small>${h}/${all.length}</small></button>`}).join('');
  const fl=[['all','전체'],['have','획득'],['miss','미획득']].map(([k,l])=>`<button type="button" class="dxchip${dexFilter===k?' on':''}" data-dexf="${k}">${l}</button>`).join('');
  ov.innerHTML=`<div class="dexbox"><div class="dexhd"><div><b>📖 인생 도감</b><div class="dxrank">🏅 ${dexTitle(pct)}</div></div><span>${have} / ${DEX.length} <em>(${pct}%)</em></span><button data-dexclose class="tb" type="button">✕</button></div>
   <div class="dexbar"><i style="width:${pct}%"></i>${[25,50,75].map(x=>`<u style="left:${x}%"></u>`).join('')}</div>
   <div class="dxstat"><span>🌱 완주한 인생 <b>${m.lives}</b>번</span><span>💼 경험한 직업 <b>${metaJobs()}</b>종</span><span>🎞️ 겪은 장면 <b>${Object.keys(m.seen).length}</b>가지</span></div>
   ${dexSel?dexDetail():`<div class="dxrow">${rc}</div><div class="dextabs">${tabs}</div><div class="dxrow"><input id="dxq" class="dxsearch" type="search" placeholder="🔍 이름 · 힌트 검색" value="${dexQ.replace(/"/g,'&quot;')}">${fl}</div><div class="dexgrid" id="dxgrid">${dexGrid()}</div>`}</div>`;
}
/* 화면 갱신 때마다 도감 확인 + 결과 화면에 이번 인생에서 새로 채운 칸 보여 주기 */
(function(){const r=hookIn('render');r.wrap=function(){try{dexScan()}catch(e){}return r.apply(this,arguments)}})();
(function(){const _s=hookIn('showEndingImage');_s.wrap=function(root,ids){try{dexScan();if(S&&!S.dexLife){S.dexLife=1;metaLoad().lives++;metaSave()}}catch(e){}_s.apply(this,arguments);try{
  const nw=(S.dexNew||[]).map(id=>DEX.find(e=>e.id===id)).filter(Boolean),box=root.querySelector('.box'),h=root.querySelector('ul');if(!box||!h)return;
  const rec=dexLoad(),have=DEX.filter(e=>rec[e.id]).length,el=document.createElement('div');el.className='endalbum';
  el.innerHTML=`<b>📖 도감 ${have} / ${DEX.length}</b>${nw.length?`<div class="dexnew">${nw.map(e=>`<span style="--rc:${DEX_COLOR[e.rar]}">${e.ico} ${e.name}</span>`).join('')}</div><p class="hint">이번 인생에서 새로 채운 칸이에요.</p>`:'<p class="hint">이번 인생에서는 새로 채운 칸이 없어요. 다른 길도 걸어 보세요!</p>'}<button type="button" id="dexopen2" class="tb">📖 도감 열기</button>`;
  box.insertBefore(el,h);const b=el.querySelector('#dexopen2');if(b)b.onclick=dexOpen;}catch(e){}}})();
setTimeout(()=>{const b=document.getElementById('bDex');if(b)b.onclick=dexOpen},0);
