/* ===== 그림 넣기 도우미 (?assets=1) + 새 파일 자동 감지 =====
 * - 폴더에 파일을 넣거나 이 화면에서 붙여넣기/끌어다 놓기 하면, 새로고침 없이 게임 화면에 바로 반영된다. (python server.py 로 열었을 때)
 * - python server.py 없이 열면(게시 링크 등) 업로드·자동 생성은 꺼지고, 목록 보기만 된다.
 * - GEMINI_API_KEY 환경변수가 있으면 '🎨 Gemini API 로 자동 생성'도 쓸 수 있다(서버에서만 호출, 키는 화면에 나오지 않는다). */
const GEMINI_STYLE='한국을 배경으로 한 인생 시뮬레이션 게임의 일러스트. 따뜻한 감성의 2D 일러스트(약간 도트·픽셀 게임 감성이 섞인 부드러운 그림), 선명한 색감, 단순한 면 처리, 얇은 외곽선, 2.5~3등신의 귀여운 캐릭터, 모든 장면에서 같은 그림체. 16:9 가로 비율. 그림 안에 글자·숫자·로고·워터마크를 넣지 말 것. 실제 브랜드·실존 인물·실제 종교/정당의 이름과 상징은 쓰지 말 것. 폭력·자해·범죄는 직접 보여 주지 말고 분위기·실루엣·소품으로만 표현할 것.';
const assetSrv={ok:false,gemini:false};
const ASSET_PRESENT=new Map();                       /* 'kind/id' -> 확장자 (서버가 알려 준 현재 파일들) */
/* python server.py 가 화면을 보낼 때 window.__LIFE_SRV 표시를 넣어 준다. 표시가 없으면 서버가 없는 것이라 따로 묻지 않는다(404 방지) */
async function assetStatus(){const j=window.__LIFE_SRV;assetSrv.ok=!!(j&&j.assets===true);assetSrv.gemini=!!(j&&j.gemini);return assetSrv}
function resetAsset(key){const [kind,...r]=key.split('/'),id=r.join('/');for(const e of assetExts()){const u=assetUrl(kind,id,e);ASSET_STATE.delete(u);ASSET_WARNED.delete(u);ASSET_BUST.set(u,Date.now())}ASSET_WARNED.delete(assetUrl(kind,id))}
async function syncAssets(first){
  if(!assetSrv.ok)return false;
  try{
    const j=await (await fetch('/api/assets',{cache:'no-store'})).json(),now=new Map();
    for(const k in j)for(const id in j[k])now.set(k+'/'+id,j[k][id]);
    let changed=false;
    for(const [key,ext] of now)if(ASSET_PRESENT.get(key)!==ext){changed=true;resetAsset(key)}
    for(const key of [...ASSET_PRESENT.keys()])if(!now.has(key)){changed=true;resetAsset(key)}
    ASSET_PRESENT.clear();now.forEach((v,k)=>ASSET_PRESENT.set(k,v));
    if(changed&&!first)SceneImg.key='';              /* 다음 프레임에 장면 이미지를 다시 고른다 */
    return changed;
  }catch(e){return false}
}
async function uploadAsset(kind,id,file){
  const r=await fetch(`/api/asset?kind=${kind}&id=${encodeURIComponent(id)}`,{method:'POST',headers:{'X-Asset-Upload':'1','Content-Type':file.type||'application/octet-stream'},body:file});
  const j=await r.json().catch(()=>({ok:false,error:'HTTP '+r.status}));
  if(!r.ok||!j.ok)throw new Error(j.error||('HTTP '+r.status));
  ASSET_PRESENT.set(kind+'/'+id,j.ext);resetAsset(kind+'/'+id);SceneImg.key='';return j;
}
async function generateAsset(kind,id,prompt){
  const r=await fetch('/api/gen',{method:'POST',headers:{'X-Asset-Upload':'1','Content-Type':'application/json'},body:JSON.stringify({kind,id,prompt})});
  const j=await r.json().catch(()=>({ok:false,error:'HTTP '+r.status}));
  if(!r.ok||!j.ok)throw new Error(j.error||('HTTP '+r.status));
  ASSET_PRESENT.set(kind+'/'+id,j.ext);resetAsset(kind+'/'+id);SceneImg.key='';return j;
}
/* 장면별 주인공 나이 (게임은 13~26세) */
const AGE_SCHOOL=/^(school|schoolbag|academy|cafeteria|nightstudy|entrance|fieldtrip|mockexam|cram|csatday|csatdone|hsgrad|record|counsel|exam|sprint|festival|election|handhold|crush|bullied|skipclass|hangul|sportstrain|techlab|playground|dropout|study)$/;
const AGE_UNIV=/^(campus|campuscafe|campusdate|clubfair|clubroom|daedongje|dept|dorm|dormnight|gradecheck|gwating|labclass|lawnnap|lecture|leaveform|mt|orientation|profoffice|scholar|teamproject|tuition|tutor|univgrad|grad|airport|seminary|library)$/;
const AGE_ARMY=/^(armyfair|armystudy|barracks|bootcamp|dischargecal|guardnight|mess|visit)$/;
const AGE_JOB=/^(office|meeting|mentor|overtime|promotion|quitjob|teamdinner|excel|bonus|firstday|intern|interview|restday|leave|warehouse|delivery|sunsetwalk|subway|bizopen|bizclose|startup|marry|honeymoon|newlyhome|housework|jeonse|newcar|proposal|weddingguest|babycry|babyroom|bedtime|birthday|daycare|sportsday|kidcook|kiddraw|toyplay|storybook|bubbles|ballplay|family|divorce|assembly|campaign|election|electionnight|partyroom|voting|pulpit|ordination)$/;
function ageHint(r){
  const id=r.base||r.id,sc=(r.fallback||'').trim();
  const key=/^ev_/.test(id)?sc:id.replace(/^(job_|tier_|ending_.*)/,m=>m);
  if(r.kind==='endings')return '주인공은 '+AGE_CAP+'세의 청년(어른스러운 얼굴, 대학생~사회초년생 느낌)으로 그릴 것.';
  if(r.kind==='jobs')return '주인공은 24~'+AGE_CAP+'세의 사회초년생(직업에 어울리는 어른스러운 모습)으로 그릴 것.';
  if(AGE_ARMY.test(key))return '주인공은 20~22세의 청년 병사로 그릴 것.';
  if(AGE_UNIV.test(key))return '주인공은 20~24세의 대학생(앳되지만 어른스러운 얼굴)으로 그릴 것.';
  if(AGE_JOB.test(key))return '주인공은 24~'+AGE_CAP+'세의 사회초년생 청년으로 그릴 것.';
  if(AGE_SCHOOL.test(key))return '주인공은 13~18세의 중·고등학생(교복 또는 학생 옷차림)으로 그릴 것.';
  return '주인공은 13~'+AGE_CAP+'세 사이의 청소년~청년인데, 이 장면에서는 17~22세 정도의 10대 후반~20대 초반으로 그릴 것.';
}
function assetPrompt(r){
  const d=r.desc.replace(/^\[(남|여)\](\[[^\]]+\])?\s*/,'').replace(/\s*\(장면 이름[^)]*\)/,'').trim();
  const what=r.kind==='jobs'?`직업 일상 장면: ${d.replace(/^(직업|회사 종류) · /,'')}`
    :r.kind==='endings'?`엔딩 장면(${AGE_CAP}살 인생의 마무리, 여운이 남는 분위기): ${d.replace(/^엔딩 · ([a-z_]+ — )?/,'')}`
    :(r.base||r.id).startsWith('ev_')&&!d.includes('배경:')?`장면: ${d}
[연출 지시] 이 한 문장의 사건이 한눈에 드러나는 한 장면으로 그릴 것. 배경은 사건에 어울리는 한국의 일상 공간(집·학교·거리·사무실 등)으로 정하고, 주인공의 표정과 몸짓, 관련 소품으로 상황을 보여 줄 것.`
    :`장면: ${d}`;
  const who=r.g==='_m'?'주인공(그림에 나오는 본인 캐릭터)은 반드시 한국인 남성(남자)으로 그릴 것. 여성으로 그리지 말 것.':r.g==='_f'?'주인공(그림에 나오는 본인 캐릭터)은 반드시 한국인 여성(여자)으로 그릴 것. 남성으로 그리지 말 것.':'';
  const age='\n\n[나이 - 꼭 지킬 것] '+ageHint(r);
  const wl=r.w?'\n\n[집(방) 분위기 - 꼭 지킬 것] '+wealthText(r.w):'';
  return `${GEMINI_STYLE}\n\n${what}${age}${wl}${who?'\n\n[성별 - 꼭 지킬 것] '+who:''}`;
}
const WEALTH_LABEL={rich:'[부유한 집안]',mid:'[평범한 집안]',poor:'[어려운 집안]'};
const WEALTH_CUE={
 rich:{cues:'방과 살림이 넓고 새것처럼 깨끗하고 고급스럽다: 넓은 방 또는 큰 거실, 큰 창과 고급 커튼, 좋은 침대와 책상, 큰 TV, 최신 노트북·태블릿, 화분과 조명이 잘 갖춰진 집. 주인공 옷도 깔끔하고 새것 같다. 따뜻하고 여유로운 분위기.'},
 mid:{cues:'방과 살림이 적당하고 정돈되어 있다: 보통 크기의 방 또는 거실, 평범한 침대와 책상과 책장, 흔한 가구와 TV. 주인공 옷도 깔끔하지만 평범하다. 편안한 분위기.'},
 poor:{cues:'방과 살림이 좁고 낡았다: 아주 좁은 방, 빛바랜 벽지와 얼룩, 오래돼 보이는 낡은 침대·이불과 작은 책상, 한쪽 구석에 쌓아 둔 짐과 널어 둔 빨래, 오래된 선풍기, 작은 창으로 들어오는 약한 빛. 주인공 옷도 색이 바랜 낡은 옷. 쓸쓸하지만 정리하며 사는 따뜻함도 함께 보이는 분위기.'}
};
function wealthText(w){
  const c=WEALTH_CUE[w];if(!c)return '';
  return `집(방) 안 모습을 이렇게 그릴 것: ${c.cues}
- 형편을 설명하는 글자·문구·말풍선·자막은 절대 그림에 넣지 말 것. 오직 집과 소품의 모습으로만 보여 줄 것.`;
}

const assetOrder=r=>r.id==='ending_default'?0:(r.kind==='events'&&!r.id.startsWith('ev_'))?1:r.kind==='jobs'?2:r.kind==='endings'?3:4;
function openAssetPanel(){
  if(document.getElementById('assetPanel'))return;
  const rows=[];for(const b of assetManifest().sort((a,b)=>assetOrder(a)-assetOrder(b)))for(const g of ['_m','_f']){
    if(b.kind==='events'&&WEALTH_EARLY.has(b.id)){for(const w of WEALTH_TIERS)rows.push({...b,base:b.id,id:b.id+g+'_'+w,g,w,desc:(g==='_m'?'[남]':'[여]')+WEALTH_LABEL[w]+' '+b.desc})}
    else rows.push({...b,base:b.id,id:b.id+g,g,desc:(g==='_m'?'[남] ':'[여] ')+b.desc});
  }
  const key=r=>r.kind+'/'+r.id;
  const box=document.createElement('div');box.id='assetPanel';
  box.style.cssText='position:fixed;inset:0;z-index:50;background:var(--bg);color:var(--ink);overflow:auto;padding:16px;font-size:13px';
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  box.innerHTML=`<div style="max-width:980px;margin:0 auto">
  <h2 style="margin:0 0 6px">🖼️ 그림 넣기</h2>
  <p style="color:var(--sub);margin:0 0 8px">폴더 <b>${ASSET_CONFIG.base}</b> · 확장자 <b>${ASSET_CONFIG.ext}</b>(png·jpg도 자동 인식) · 권장 비율 <b>16:9</b> · <span id="apMode"></span></p>
  <div id="apNext" style="border:2px solid var(--gold);border-radius:14px;padding:12px;background:var(--card);margin:8px 0"></div>
  <div id="apGem" style="display:none;border:1px solid var(--line);border-radius:14px;padding:12px;background:var(--card);margin:8px 0"></div>
  <p><select id="apFilter"><option value="all">전체</option><option value="missing">없는 것만</option><option value="events">이벤트·장면</option><option value="jobs">직업</option><option value="endings">엔딩</option></select>
   <button id="apCopy">📋 마크다운 복사</button> <button id="apJson">📄 JSON 보기</button> <button id="apClose">닫기</button> <span id="apStat" style="color:var(--sub)"></span></p>
  <table style="width:100%;border-collapse:collapse"><thead><tr style="text-align:left;color:var(--sub)"><th>상태</th><th>종류</th><th>id (파일 이름, _m=남 _f=여)</th><th>설명</th></tr></thead><tbody id="apBody"></tbody></table></div>`;
  document.body.appendChild(box);
  const $a=s=>box.querySelector(s);let skip=new Set(),shown=[];
  const has=r=>ASSET_PRESENT.has(key(r)),total=rows.length;
  const present=()=>rows.filter(has).length;
  const nextRow=()=>rows.find(r=>!has(r)&&!skip.has(key(r)));
  async function drawAll(){
    $a('#apMode').textContent=assetSrv.ok?'폴더에 넣거나 여기서 붙여넣기 하면 새로고침 없이 바로 반영돼요':'이 화면은 로컬 서버(python server.py)에서 열어야 넣기·자동 생성을 쓸 수 있어요';
    const f=$a('#apFilter').value;
    shown=rows.filter(r=>f==='all'||(f==='missing'?!has(r):r.kind===f||(f==='events'&&r.kind==='events')));
    $a('#apBody').innerHTML=shown.map((r,i)=>`<tr data-k="${key(r)}" style="border-top:1px solid var(--line)"><td>${has(r)?'✅':'❌'}</td><td>${r.kind}</td><td><code>${r.id}</code></td><td>${esc(r.desc)}</td></tr>`).join('');
    $a('#apStat').textContent=`${present()}/${total} 있음`;
    drawNext();drawGem();
  }
  function drawNext(){
    const r=nextRow(),el=$a('#apNext');
    if(!r){el.innerHTML='<b>🎉 모든 그림이 채워졌어요!</b>';return}
    el.innerHTML=`<div style="font-weight:700;margin-bottom:4px">다음에 넣을 그림 (${present()}/${total})</div>
     <div><b>${r.kind}</b> / <code>${r.id}</code> — ${esc(r.desc)}</div>
     <div style="margin:8px 0"><button id="apPrompt">📋 Gemini용 글 복사</button> <button id="apSkip">건너뛰기</button> <label style="margin-left:6px"><input type="file" id="apFile" accept="image/*" style="display:none"><button type="button" id="apPick">📁 파일 고르기</button></label></div>
     <div id="apDrop" style="border:2px dashed var(--line);border-radius:12px;padding:18px;text-align:center;color:var(--sub)">${assetSrv.ok?'여기로 이미지를 끌어다 놓거나, 이 화면에서 <b>Ctrl+V</b> 로 붙여넣으세요':'로컬 서버에서만 넣을 수 있어요'}</div><div id="apMsg" style="margin-top:6px"></div>`;
    $a('#apPrompt').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(assetPrompt(r)).then(()=>{$a('#apMsg').textContent='복사했어요. Gemini에 붙여 넣어 그림을 만들고, 만든 그림을 여기에 붙여넣으세요.'})};
    $a('#apSkip').onclick=()=>{skip.add(key(r));drawNext()};
    $a('#apPick').onclick=()=>$a('#apFile').click();
    $a('#apFile').onchange=e=>{if(e.target.files[0])put(r,e.target.files[0])};
    const dz=$a('#apDrop');dz.ondragover=e=>{e.preventDefault();dz.style.borderColor='var(--gold)'};dz.ondragleave=()=>{dz.style.borderColor='var(--line)'};
    dz.ondrop=e=>{e.preventDefault();dz.style.borderColor='var(--line)';const f=[...e.dataTransfer.files].find(x=>x.type.startsWith('image/'));if(f)put(r,f)};
  }
  async function put(r,file){
    const msg=$a('#apMsg');if(!assetSrv.ok){msg.textContent='로컬 서버(python server.py)에서 열어야 저장돼요';return}
    msg.textContent='저장 중…';
    try{await uploadAsset(r.kind,r.id,file);msg.textContent='✅ 저장했어요! 다음 그림으로 넘어가요';await drawAll()}catch(e){msg.textContent='❌ '+e.message}
  }
  function drawGem(){
    const el=$a('#apGem');if(!assetSrv.gemini){el.style.display='none';return}
    el.style.display='block';
    el.innerHTML=`<div style="font-weight:700;margin-bottom:6px">🎨 Gemini API 로 자동 생성</div>
      <div style="color:var(--sub);margin-bottom:6px">없는 그림을 앞에서부터 차례로 만들어 저장해요. 사용량에 따라 요금이 생길 수 있어요.</div>
      <input type="number" id="apN" value="5" min="1" max="50" style="width:70px"> 장 <button id="apGen">자동 생성 시작</button> <span id="apGenMsg" style="color:var(--sub)"></span>`;
    $a('#apGen').onclick=async()=>{
      const n=Math.max(1,Math.min(50,+$a('#apN').value||5)),todo=rows.filter(r=>!has(r)).slice(0,n);
      if(!todo.length)return;
      if(!(await ask(`Gemini API 로 그림 ${todo.length}장을 만들어 저장할까요?\n(사용량에 따라 요금이 생길 수 있어요. 실패하면 멈춰요.)`)))return;
      const gm=$a('#apGenMsg');
      for(let i=0;i<todo.length;i++){
        gm.textContent=`${i+1}/${todo.length} 생성 중… ${todo[i].id}`;
        try{await generateAsset(todo[i].kind,todo[i].id,assetPrompt(todo[i]));await drawAll()}catch(e){gm.textContent=`❌ ${todo[i].id}: ${e.message}`;return}
      }
      gm.textContent=`✅ ${todo.length}장 생성 완료`;
    };
  }
  $a('#apFilter').onchange=drawAll;
  $a('#apClose').onclick=()=>{window.removeEventListener('paste',onPaste);box.remove()};
  $a('#apCopy').onclick=()=>{const md=rows.map(r=>`- [${has(r)?'x':' '}] ${r.kind}/${r.id}${ASSET_CONFIG.ext} — ${r.desc}`).join('\n');navigator.clipboard&&navigator.clipboard.writeText(md).then(()=>{$a('#apStat').textContent='복사했어요'})};
  $a('#apJson').onclick=()=>{let ta=$a('#apTa');if(ta){ta.remove();return}ta=document.createElement('textarea');ta.id='apTa';ta.readOnly=true;ta.style.cssText='width:100%;height:220px;margin:8px 0;font-family:monospace;font-size:12px';ta.value=JSON.stringify({config:ASSET_CONFIG,items:rows.map(r=>({...r,path:assetUrl(r.kind,r.id)}))},null,1);$a('#apStat').after(ta);ta.focus();ta.select()};
  /* 표의 행에 바로 끌어다 놓기 */
  $a('#apBody').addEventListener('dragover',e=>{if(e.target.closest('tr'))e.preventDefault()});
  $a('#apBody').addEventListener('drop',async e=>{
    const tr=e.target.closest('tr');if(!tr)return;e.preventDefault();
    const f=[...e.dataTransfer.files].find(x=>x.type.startsWith('image/')),r=rows.find(x=>key(x)===tr.dataset.k);
    if(f&&r){try{await uploadAsset(r.kind,r.id,f);await drawAll()}catch(err){$a('#apStat').textContent='❌ '+err.message}}
  });
  function onPaste(e){const f=[...(e.clipboardData&&e.clipboardData.files||[])].find(x=>x.type.startsWith('image/'));const r=nextRow();if(f&&r){e.preventDefault();put(r,f)}}
  window.addEventListener('paste',onPaste);
  (async()=>{await assetStatus();await syncAssets(true);await drawAll()})();
}
window.openAssetPanel=openAssetPanel;
/* 시작: 서버가 있으면 폴더 변화를 몇 초마다 확인해서 새 그림을 새로고침 없이 반영 */
/* ⚡ 그림 넣기 서버(python server.py)는 내 컴퓨터에서만 돈다. 첫 fetch 준비가 70ms 넘게 첫 화면을 막아서,
 *    내 컴퓨터(localhost)에서만, 그것도 화면이 뜬 뒤에 확인한다. (?assets=1 이면 바로) */
const ASSET_LOCAL=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if(ASSET_LOCAL||/[?&]assets=1/.test(location.search))setTimeout(async()=>{
  await assetStatus();
  if(assetSrv.ok){await syncAssets(true);setInterval(()=>{if(!document.hidden)syncAssets()},5000)}
  if(/[?&]assets=1/.test(location.search))openAssetPanel();
},/[?&]assets=1/.test(location.search)?0:2500);
