/* ===== 시안 화면: 설정 · 명령 · 글씨 (게임 연결 때는 쓰지 않는다) ===== */
const CMDS=[
  {re:/피시방|pc\s*방|게임|겜/i,scene:'pcbang',pose:'game',label:'🖥️ 게임'},
  {re:/학교|등교|수업|강의|교실|학원/,scene:'school',pose:'study',label:'🏫 수업'},
  {re:/산책|걷|동네|바람|거닐|돌아다/,scene:'village',pose:'walk',label:'🚶 산책'},
  {re:/잠|자러|자자|눕|낮잠|휴식|쉬어|쉬자|쉬고/,scene:'home',pose:'sleep',label:'😴 휴식'},
  {re:/공부|숙제|시험|문제|독서|책|스펙|취업준비/,scene:'home',pose:'study',label:'📖 공부'},
  {re:/집|귀가|돌아가|방/,scene:'home',pose:'idle',label:'🏠 집에서'}
];
const interpret=text=>{text=(text||'').trim();return text?CMDS.find(c=>c.re.test(text))||null:null};
function say(t){$('#say').textContent=t}
function submit(text){const c=interpret(text);if(!c){say('알아듣지 못했어요');return}say('');perform(c)}

hooks.onChange=s=>{
  const home=s.wealth==='rich'?'부유한 집안':s.wealth==='mid'?'평범한 집안':'어려운 집안';
  $('#capT').textContent=`${s.label} · ${s.scene==='school'&&s.age>=19?'대학교':PLACE_N[s.scene]}`;
  $('#sub').textContent=`${s.male?'남자':'여자'} · ${s.age}세 ${ageLabel(s.age)} · ${home} · ${SEASONS[s.season].n}`;
  $('#ageTxt').textContent=`${s.age}세 (${ageLabel(s.age)})`;
};
function seg(id,fn){$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;[...$(id).children].forEach(x=>x.classList.toggle('on',x===b));fn(b.dataset.v)})}
seg('#sGender',v=>{S.male=v==='m';rebuildMe();rebuildNpcs();refresh(true)});
seg('#sWealth',v=>{S.wealth=v;refresh(true)});
seg('#sSeason',v=>{S.season=+v;refresh(true)});
$('#age').addEventListener('input',e=>{S.age=+e.target.value;rebuildMe();rebuildNpcs();refresh(true)});
$('#quick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$('#cmdIn').value='';submit(b.dataset.c)});
$('#cmd').addEventListener('submit',e=>{e.preventDefault();const v=$('#cmdIn').value;submit(v);$('#cmdIn').value=''});
const setBox=$('#set'),setBtn=$('#setBtn');
function toggleSet(open){setBox.hidden=!open;setBtn.setAttribute('aria-expanded',String(open));setBtn.textContent=open?'설정 접기':'설정'}
setBtn.addEventListener('click',()=>toggleSet(setBox.hidden));
toggleSet(innerWidth>=700);
refresh(true);
window.__w3d={view,S,WORLD,perform,submit,refresh,get me(){return me},camNow,camGoal};
