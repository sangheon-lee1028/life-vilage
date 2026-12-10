/* ===== 🖼️ 장면 둘러보기 — 주소 뒤에 ?gallery=1 =====
 * 게임을 진행하지 않고 3D 장면만 차례로 본다. 저장된 판은 읽지도 쓰지도 않는다(저장을 잠깐 끈다).
 *  · 종류: 생활 사건 · 사건(법조·경찰·소방) · 직업 이야기 · 기타 이벤트 · 직업 단계 장면 · 장소 전체
 *  · 이벤트는 '처음 장면'과 '선택 1~3 결과'를 모두 볼 수 있다(소품을 얹은 장면 EVK, 손으로 만든 결과 장면 LRESULT)
 *  · ◀ ▶ 또는 키보드 ← → 로 넘기고, 검색 칸에 이름 일부(예: 할머니, 법정, 1단계)를 적으면 그것만 남는다
 *  · ?gallery=1&q=할머니 처럼 열면 처음부터 검색한 채로 시작한다 (로컬에서)
 *  · 올려 둔 Artifact 에서는 링크 끝에 #gallery 를 붙여 연다 */
(function(){
  /* 로컬: ?gallery=1 · 올려 둔 Artifact 링크: 주소 끝에 #gallery (Artifact 는 ? 뒤를 넘겨주지 않고 #이름만 넘긴다) */
  if(!/[?&]gallery\b/.test(location.search)&&!/^#gallery\b/.test(location.hash))return;
  const qs=new URLSearchParams(location.search);
  window.__gallery=true;
  try{window.eval('save=function(){}')}catch(e){}   // 저장된 판을 건드리지 않는다
  const g=n=>{try{return (0,eval)(n)}catch(e){return undefined}};
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));

  /* ---- 볼 장면 목록 ---- */
  function collect(){
    const items=[],EVK=g('EVK')||{},LRES=g('LRESULT')||{},PLAN=g('SL_STAGE_PLAN')||{};
    const jobOf={};for(const [t,l] of Object.entries(JSTORY))for(const q of l)jobOf[q.id]=t;
    for(const [t,l] of Object.entries(RTID||{}))(l||[]).forEach(id=>{if(id)jobOf[id]=t});
    const catOf=id=>/^lt_/.test(id)?'생활 사건':/^case_/.test(id)?'사건 (법조·경찰·소방)':jobOf[id]?'직업 이야기':'기타 이벤트';
    const title=id=>((CH[id]&&CH[id].title)||id).replace(/\s+/g,' ');
    const optLabel=(id,i)=>{try{const o=(typeof optsOf==='function'?optsOf(CH[id]):CH[id].opts)[i];return o?o.label:''}catch(e){return ''}};
    for(const [id,keys] of Object.entries(EVK)){if(!CH[id]||!keys)continue;
      const c=catOf(id),pre=(jobOf[id]?jobOf[id]+' · ':'')+title(id);
      items.push({cat:c,key:keys[3],label:pre+' — 처음 장면'});
      for(let i=0;i<3;i++)if(keys[i]){const own=LRES[id]&&LRES[id][i];
        items.push({cat:c,key:own||keys[i],label:`${pre} — 선택 ${i+1} 결과${own?' (전용 장면)':''}: ${optLabel(id,i)}`})}}
    for(const [job,p] of Object.entries(PLAN))for(const [sc,st] of Object.entries(p))
      items.push({cat:'직업 단계 장면',key:'gal_'+sc,scene:sc,label:`${job} · ${st.join('·')}단계 · ${sc}`});
    const names=(window.__w3dAllNames?__w3dAllNames():Object.keys(W3D.scenes())).filter(n=>!/^ev\d+_\d+$/.test(n)).sort();
    for(const n of names)items.push({cat:'장소 전체',key:'gal_'+n,scene:n,label:n});
    for(const it of items)if(it.scene&&!W3_MAP[it.key])W3_MAP[it.key]={scene:it.scene,pose:(typeof slPoseOf==='function'&&slPoseOf(it.scene))||'idle'};
    return items;
  }

  /* ---- 화면 ---- */
  const css=`#galBar{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:rgba(14,17,24,.92);color:#e8eaf0;font:14px/1.4 "Malgun Gothic",system-ui,sans-serif;
      padding:10px max(14px,env(safe-area-inset-right)) calc(10px + env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));display:flex;flex-direction:column;gap:8px}
    #galBar .row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    #galBar select,#galBar input{background:#1c2130;color:#e8eaf0;border:1px solid #333b50;border-radius:8px;padding:7px 9px;font:inherit;min-width:0}
    #galBar input{flex:1 1 140px}#galBar #galItem{flex:1 1 260px;max-width:100%}
    #galBar button{background:#3a6ae8;color:#fff;border:0;border-radius:8px;padding:7px 14px;font:inherit;font-weight:700;cursor:pointer}
    #galBar button.ghost{background:#262c3d}
    #galLabel{font-weight:700;font-size:15px;overflow-wrap:anywhere}#galInfo{color:#9aa3b5;font-size:12.5px}`;
  async function start(){
    for(let i=0;i<60&&!(window.W3D&&W3D.scenes&&typeof S!=='undefined');i++)await sleep(200);
    try{if(window.routeLoadAll)await routeLoadAll()}catch(e){}
    try{window.__auto=false;window.eval('save=function(){}');newLife()}catch(e){}   // 화면 속 주인공 (저장 안 함)
    /* 3D 화면만 남기고 게임 화면은 숨긴다 */
    const host=document.getElementById('stage3d');
    const hideOthers=()=>{for(const c of document.body.children)if(c.id!=='app'&&c.id!=='galBar'&&c.tagName!=='SCRIPT'&&c.tagName!=='STYLE')c.style.display='none';
      const app=document.getElementById('app');if(app)for(const c of app.children)if(c!==host)c.style.visibility='hidden'};
    hideOthers();setInterval(hideOthers,1500);
    const items=collect(),cats=['생활 사건','사건 (법조·경찰·소방)','직업 이야기','기타 이벤트','직업 단계 장면','장소 전체'];
    const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    const bar=document.createElement('div');bar.id='galBar';
    bar.innerHTML=`<div class="row"><select id="galCat" aria-label="종류">${cats.map(c=>`<option>${c}</option>`).join('')}<option>모두</option></select>
      <input id="galQ" placeholder="검색 (예: 할머니 · 법정 · 3단계)" aria-label="검색"><button class="ghost" id="galPrev" aria-label="이전">◀</button><button id="galNext" aria-label="다음">▶</button></div>
      <div class="row"><select id="galItem" aria-label="장면 목록"></select></div>
      <div id="galLabel"></div><div id="galInfo"></div>`;
    document.body.appendChild(bar);
    const $g=id=>bar.querySelector('#'+id);
    let list=[],idx=0;
    function filter(){const c=$g('galCat').value,q=$g('galQ').value.trim().toLowerCase();
      list=items.filter(it=>(c==='모두'||it.cat===c)&&(!q||it.label.toLowerCase().includes(q)||it.key.toLowerCase().includes(q)));
      $g('galItem').innerHTML=list.slice(0,3000).map((it,i)=>`<option value="${i}">${it.label.replace(/</g,'&lt;')}</option>`).join('');idx=0;show()}
    function show(){
      if(!list.length){$g('galLabel').textContent='찾는 장면이 없어요';$g('galInfo').textContent='';return}
      idx=(idx+list.length)%list.length;const it=list[idx];$g('galItem').value=String(idx);
      $g('galLabel').textContent=it.label;
      const m=W3_MAP[it.key]||{};$g('galInfo').textContent=`${idx+1} / ${list.length} · ${it.cat} · 장면 ${m.scene||'?'}${m.pose?' · 포즈 '+m.pose:''} · 키 ${it.key}`;
      try{S.pending=null;V.act=it.key;V.start=performance.now();V.until=V.start+3600e3}catch(e){}
    }
    $g('galCat').onchange=filter;$g('galQ').oninput=()=>{clearTimeout(filter.t);filter.t=setTimeout(filter,250)};
    $g('galPrev').onclick=()=>{idx--;show()};$g('galNext').onclick=()=>{idx++;show()};$g('galItem').onchange=e=>{idx=+e.target.value;show()};
    addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight'){idx++;show()}if(e.key==='ArrowLeft'){idx--;show()}});
    if(qs.get('q')){$g('galQ').value=qs.get('q');$g('galCat').value='모두'}
    filter();
    window.__galleryItems=items;
  }
  setTimeout(()=>start().catch(e=>console.error('gallery',e)),300);
})();
