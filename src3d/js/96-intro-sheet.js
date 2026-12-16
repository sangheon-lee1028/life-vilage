/* ===== 🪪 자기소개 창 (인생 마을 전용) =====
 * 새 인생을 뽑을 때마다(처음 시작 · 🔄 새 인생) 새 창이 열린다.
 * 왼쪽에는 주인공의 모습(3D)이, 오른쪽에는 재능·집안·외모·성격과 수치 그래프가 나온다.
 * "다른 아이 보기"를 누를 때마다 새 아이가 나오고, "이 아이로 시작"을 누르면 인생이 시작된다. (도박 성향은 숨겨 둔다) */
W3_MAP.introsheet={scene:'intro_stage',pose:'idle'};
const IS_STATS=[['grade','학업','#7ec8ff'],['health','체력','#7be0a0'],['mental','멘탈','#c88bff'],['social','인맥','#ffb86b'],['happy','행복','#ff8fb8']];
function isRadar(vals){
  const n=vals.length,cx=70,cy=70,R=56,pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [cx+Math.cos(a)*R*r,cy+Math.sin(a)*R*r]};
  const ring=k=>vals.map((_,i)=>pt(i,k).join(',')).join(' ');
  const poly=vals.map((v,i)=>pt(i,Math.max(.08,Math.min(1,v/100))).join(',')).join(' ');
  const lab=IS_STATS.map((s,i)=>{const [x,y]=pt(i,1.28);return `<text x="${x}" y="${y+4}" text-anchor="middle" font-size="10" fill="#d8d0f0">${s[1]}</text>`}).join('');
  return `<svg viewBox="-14 -10 168 160" class="isradar">${[.33,.66,1].map(k=>`<polygon points="${ring(k)}" fill="none" stroke="rgba(255,255,255,.18)"/>`).join('')}${vals.map((_,i)=>{const [x,y]=pt(i,1);return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(255,255,255,.12)"/>`}).join('')}<polygon points="${poly}" fill="rgba(240,192,64,.35)" stroke="#f0c040" stroke-width="2"/>${lab}</svg>`;
}
function introSheet(){
  return new Promise(resolve=>{
    document.body.classList.add('isheet');
    const ov=document.createElement('div');ov.id='isheet';document.body.appendChild(ov);
    const play=()=>{try{V.act='introsheet';V.start=performance.now();V.until=V.start+1e11}catch(e){}};
    const draw=()=>{
      const f=(typeof fam==='function')?fam():{icon:'🏠',label:'평범한 집안'};
      const t=(typeof TALENT_BY!=='undefined'&&TALENT_BY[S.talent])||null;
      const tr=(S.traits||[]).map(x=>(typeof TRAITS!=='undefined'&&TRAITS[x])?TRAITS[x].ico+' '+TRAITS[x].n:x).join('  ');
      const gr=S.look?S.look.grade:'B',gname=({A:'잘생긴·예쁜 편',B:'평범한 얼굴',C:'평범보다 조금 아쉬운 얼굴',S:'눈에 띄는 외모'})[gr]||'평범한 얼굴';
      const vals=IS_STATS.map(s=>Math.max(0,Math.min(100,Math.round(S[s[0]]||0))));
      ov.innerHTML=`<div class="isname"><b>${S.full}</b><span>${S.male?'남자':'여자'} · ${S.year-2000}세 · ${S.region||''}</span></div>
      <div class="ispanel"><div class="isq">이 아이를 키우시겠습니까?</div>
        ${t?`<div class="istalent"><span>${t.ico}</span><div><small>재능</small><b>${t.field}: ${t.name}</b></div></div>`:''}
        <div class="isinfo">
          <div><em>🏠 집안</em><span>${f.label||f.n||"집안"}</span></div>
          <div><em>🪞 외모</em><span>${gname}</span></div>
          <div><em>🏃 운동</em><span>${S.sportLike?'운동을 좋아해요':'운동은 귀찮아요'}</span></div>
          <div><em>🧠 성격</em><span>${tr}</span></div>
          <div><em>🏘️ 지역</em><span>${S.region||''}</span></div></div>
        <div class="isgraph"><div class="isbars">${IS_STATS.map((s,i)=>`<div class="isbar"><em>${s[1]}</em><div><i style="--c:${s[2]};width:0" data-w="${vals[i]}"></i></div><b>${vals[i]}</b></div>`).join('')}</div>${isRadar(vals)}</div>
        <div class="isbtns"><button class="opb main" id="isGo">🌱 이 아이로 시작</button><button class="opb" id="isRe">🔄 다른 아이 보기</button></div></div>`;
      requestAnimationFrame(()=>requestAnimationFrame(()=>ov.querySelectorAll('.isbar i').forEach(e=>e.style.width=e.dataset.w+'%')));
      ov.querySelector('#isGo').onclick=()=>{ov.remove();document.body.classList.remove('isheet');try{V.until=0;if(window.__resetView)window.__resetView()}catch(e){}resolve()};
      ov.querySelector('#isRe').onclick=()=>{newLife();play();draw()};
    };
    play();draw();
  });
}
/* 🔄 새 인생 버튼: 확인 뒤 새 아이를 뽑고 자기소개 창을 연다 */
setTimeout(()=>{const b=document.getElementById('restart');if(!b)return;
  b.onclick=async()=>{if(await ask('지금 인생을 버리고 새로 뽑을까요?')){try{localStorage.removeItem('god_life_v1')}catch(e){}const en=document.getElementById('end');if(en)en.hidden=true;newLife();await introSheet()}}},0);
