/* ===== 📷 인생 사진 (인생 마을 전용) =====
 * 연표와 도감 사이의 '인생 사진' 버튼 → 이번 인생에서 겪은 흔치 않은 중요한 순간만 모아 보여 준다.
 *  - 연표(S.hist)에 남은 사건 중 '특별한 것'(결혼·졸업·우승·당선·승진 단계·큰 사건 등)만 골라 S.lp 에 저장한다. 평범한 일(입학·휴학·퇴사 등)은 넣지 않는다.
 *  - 직업 이야기에서 '대성공'을 거두면 그 순간도 저장한다.
 *  - 사진이 assets 에 있으면 사진을, 없으면 이모지 카드로 보여 준다. 사진은 이 창과 결과 화면에서만 쓴다. */
const LP_RULES=[   /* [패턴, 이모지, 별(희귀도), 사진 후보 id(events)] */
 [/결혼 \(|와\(과\) 결혼/,'💍',4,['marry','proposal']],
 [/신혼여행 (?!은)/,'🏝️',3,['honeymoon']],
 [/대학 졸업|석사 학위|박사 학위/,'🎓',3,['graduation','gradfamily']],
 [/합격·입사/,'🏢',2,[]],
 [/우승/,'🏆',4,['champion']],
 [/로 데뷔|으로 데뷔/,'🎤',3,['debut']],
 [/당선/,'🗳️',4,['electionnight']],
 [/무공훈장/,'🎖️',5,['sfmedal']],
 [/특수 작전 성공/,'🎖️',4,['sfbattle']],
 [/NASA 연구원으로 합격/,'🚀',5,['nasa']],
 [/쿠데타에 성공해 대통령/,'👑',5,['president']],
 [/우주 미아/,'🌌',5,['spacelost']],
 [/블랙홀/,'🛸',5,['blackhole']],
 [/권력을 장악/,'🚩',5,['power']],
 [/평창 올림픽/,'🏅',3,[]],
 [/그룹 설립/,'🏙️',5,['tycoon']],
 [/창업|호점 오픈|그룹 설립/,'🏪',3,['bizopen']],
 [/외모가 달라졌다/,'💎',3,['makeover']],
 [/첫 차 구입|새 차 구입/,'🚗',2,['newcar']],
 [/전셋집 마련/,'🏠',2,['house']],
 [/어학연수|교환학생|유학/,'✈️',3,[]],
 [/첫 해외여행/,'🧳',2,[]],
 [/출소/,'🚪',3,['prison']],
 [/큰 교통사고|교통사고로 입원/,'🚑',3,['accident']],
 [/이혼$|이혼 /,'💔',3,['divorce']],
 [/를 떠나보냈다|가장 가까운 사람을 잃고/,'🕯️',3,['funeral','memorial']],
 [/교회를 개척|목사 안수/,'🙏',4,['church']],
 [/스님이 되|사미계|구족계/,'🙏',4,['temple']],
 [/체육 특기자 장학생/,'🏟️',3,[]],
 [/청소년 모델|길거리 캐스팅/,'📸',3,['streetcast']],
 [/은퇴/,'🌅',3,[]],
 [/장기 복무 장교/,'🎖️',3,[]],
 [/영화 흥행 대박/,'🎬',4,['blockbuster']],
 [/월드투어 레전드 가수|힙합 레전드|레전드 아이돌/,'🌍',5,['worldtour']],
 [/세계적인 거장 감독/,'👑',5,['masterdirector']],
 [/우주선을 타고 지구로 돌아왔다/,'🌊',5,['spacereturn']],
 [/우주에서 지구의 가족과 영상통화/,'📞',4,['spacecall']],
 [/쿠데타가 실패해/,'⛓️',5,['coupfail']],
 [/쿠데타를 거부/,'🛡️',5,['coupresist']],
 [/교단 총회장으로/,'🏛️',5,['assemblyhead']],
 [/큰스님으로 모셔졌다/,'🪷',5,['greatmonk']],
 [/불법에 손을 댔다/,'💸',4,['loanshark']],
 [/돌이킬 수 없는 선을 넘었다/,'☠️',4,['darkline']],
 [/루트 \d단계 성공/,'🌟',3,[]]
];
const lpJobImg=t=>(typeof JOB_KEY!=='undefined'&&JOB_KEY[t])?[{kind:'jobs',id:'job_'+JOB_KEY[t]}]:[];
function lpClassify(line){
  if(typeof line!=='string')return null;
  const m=line.match(/^(\d{4})\s+(.*)$/);if(!m)return null;
  const y=+m[1],tx=m[2].trim();
  const pr=tx.match(/^(\S+)\s+(.+?) 루트: (.+)\(으\)로 승진$/);   // 직업 루트 승진: 3단계부터, 단계가 높을수록 별이 늘어난다
  if(pr){const R=ROUTES&&ROUTES[pr[2]],lv=R?R.stages.indexOf(pr[3]):-1;if(lv<2)return null;return {y,ico:pr[1],t:`${pr[2]} · ${pr[3]}`,rar:Math.min(5,lv+1),imgs:lpJobImg(pr[2])}}
  for(const [re,ico,rar,ids] of LP_RULES){if(re.test(tx)){const clean=tx.replace(/^[^\s가-힣A-Za-z0-9(]+\s*/,'');return {y,ico,t:clean.length>40?clean.slice(0,39)+'…':clean,rar,imgs:ids.map(id=>({kind:'events',id}))}}}
  return null;
}
function lifePic(ico,t,rar,imgs){   /* 직접 저장 (대성공 같은 순간) */
  if(!S)return;S.lp=S.lp||[];
  const y=S.year,k=y+'|'+t;if(S.lp.some(p=>p.k===k))return;
  S.lp.push({k,y,ico,t,rar:rar||3,imgs:imgs||[]});lpToast(ico,t);
}
function lpToast(ico,t){
  try{const e=document.createElement('div');e.className='dextoast';e.innerHTML=`<b>📷 인생 사진에 저장!</b><span>${ico} ${t}</span>`;document.body.appendChild(e);setTimeout(()=>e.classList.add('on'),30);setTimeout(()=>{e.classList.remove('on');setTimeout(()=>e.remove(),400)},2400)}catch(x){}
}
function lpScan(){
  if(!S||!S.hist)return;
  const first=S.lpN==null;   /* 처음 보는 인생(옛 저장 포함)은 조용히 채워 넣는다 */
  const from=S.lpN||0;if(S.hist.length<=from){S.lpN=S.hist.length;return}
  S.lp=S.lp||[];
  for(let i=from;i<S.hist.length;i++){
    const c=lpClassify(S.hist[i]);if(!c)continue;
    const k=c.y+'|'+c.t;if(S.lp.some(p=>p.k===k))continue;
    S.lp.push({k,y:c.y,ico:c.ico,t:c.t,rar:c.rar,imgs:c.imgs});if(!first)lpToast(c.ico,c.t);
  }
  S.lpN=S.hist.length;
}
(function(){const _r=hookIn('render');_r.wrap=function(){const v=_r.apply(this,arguments);try{lpScan()}catch(e){}return v}})();
/* ---- 창 ---- */
function lpOpen(){
  let ov=document.getElementById('lpov');
  if(!ov){ov=document.createElement('div');ov.id='lpov';document.body.appendChild(ov);ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('[data-lpclose]'))ov.hidden=true})}
  try{lpScan()}catch(e){}
  const list=(S&&S.lp)||[];
  const cards=list.map((p,i)=>`<figure class="lpc r${p.rar}"><div class="lpimg" data-lpi="${i}"><span>${p.ico}</span></div><figcaption><b>${p.t}</b><small>${p.y}년 · ${Math.max(13,Math.min(AGE_CAP,p.y-2000))}세 · ${'★'.repeat(p.rar)}</small></figcaption></figure>`).join('');
  ov.innerHTML=`<div class="lpbox"><div class="lphd"><b>📷 인생 사진</b><span>이번 인생의 중요한 순간 ${list.length}장</span><button type="button" class="tb" data-lpclose>닫기</button></div><p class="lpnote">흔치 않은 특별한 일을 겪으면 이곳에 사진이 남아요. 평범한 일상은 담기지 않아요.</p>${list.length?`<div class="lpgrid">${cards}</div>`:'<p class="lpempty">아직 남은 사진이 없어요.<br>결혼·졸업·우승·승진 같은 특별한 순간을 맞으면 여기에 쌓여요.</p>'}</div>`;
  ov.hidden=false;
  ov.querySelectorAll('[data-lpi]').forEach(async el=>{const p=list[+el.dataset.lpi];if(!p||!p.imgs||!p.imgs.length||typeof firstAsset!=='function')return;try{const u=await firstAsset(p.imgs);if(u&&el.isConnected){el.style.backgroundImage=`url("${bustUrl(u)}")`;el.classList.add('has')}}catch(e){}});
}
setTimeout(()=>{const b=document.getElementById('bPics');if(b)b.onclick=lpOpen},0);
