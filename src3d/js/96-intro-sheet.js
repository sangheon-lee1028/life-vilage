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
      const job=(S.job&&S.job.title)||'없음',V_=k=>vals[IS_STATS.findIndex(s=>s[0]===k)];
      const orn='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 60V22C4 11 11 4 22 4H60"/><path d="M12 60V28C12 19 19 12 28 12H60" opacity=".55"/><path d="M22 22c8 0 12 4 12 10 0 5-4 8-8 7-4-1-4-6 0-6" /><circle cx="9" cy="9" r="3" fill="currentColor"/></svg>';
      ov.innerHTML=`<div class="isname2"><b>${S.full}</b><span>${S.male?'남자':'여자'} · ${S.year-2000}세 · ${S.region||''}</span></div>
      <div class="ispanel stw">
        ${['tl','tr','bl','br'].map(c=>`<i class="stc ${c}">${orn}</i>`).join('')}
        <svg class="sttop" viewBox="0 0 130 34" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 34C20 34 22 8 44 8c10 0 14 8 21 8s11-8 21-8c22 0 24 26 40 26" /><path d="M30 34c6-10 14-12 22-12 6 0 9 4 13 4s7-4 13-4c8 0 16 2 22 12" opacity=".6"/></svg>
        <div class="stt">상태창</div><div class="stln"></div>
        <div class="strow"><div>이름 : <b>${S.full}</b></div><div class="r">나이 : <b>${S.year-2000}</b></div>
          <div>직업 : <b>${job}</b></div><div class="r">성별 : <b>${S.male?'남':'여'}</b></div></div>
        ${t?`<div class="sttitle">재능 : <b>${t.ico} ${t.field}: ${t.name}</b></div>`:''}
        <div class="stbar"><span class="l">체력 : ${vals[1]}</span><div class="t"><i data-w="${vals[1]}"></i></div></div>
        <div class="stbar mp"><span class="l">멘탈 : ${vals[2]}</span><div class="t"><i data-w="${vals[2]}"></i></div></div>
        <div class="stln end"></div>
        <div class="stats"><div><em>학업 :</em><b>${vals[0]}</b></div><div><em>인맥 :</em><b>${vals[3]}</b></div><div><em>행복 :</em><b>${vals[4]}</b></div><div><em>지역 :</em><b>${S.region||'-'}</b></div></div>
        <div class="stradar">${isRadar(vals)}</div>
        <div class="stln end"></div>
        <div class="stinfo"><div><em>집안 :</em><span>${f.label||f.n||"집안"}</span></div><div><em>외모 :</em><span>${gname}</span></div><div><em>운동 :</em><span>${S.sportLike?'운동을 좋아해요':'운동은 귀찮아요'}</span></div><div><em>성격 :</em><span>${tr}</span></div></div>
        <div class="stpt">이 아이를 키우시겠습니까?</div>
        <div class="isbtns"><button class="opb main" id="isGo">🌱 이 아이로 시작</button><button class="opb" id="isRe">🔄 다른 아이 보기</button></div></div>`;
      requestAnimationFrame(()=>requestAnimationFrame(()=>ov.querySelectorAll('.isbar i,.stbar i').forEach(e=>e.style.width=e.dataset.w+'%')));
      ov.querySelector('#isGo').onclick=()=>{ov.remove();document.body.classList.remove('isheet');try{V.until=0;if(window.__resetView)window.__resetView()}catch(e){}resolve()};
      ov.querySelector('#isRe').onclick=()=>{newLife();play();draw()};
    };
    play();draw();
  });
}
/* 🔄 새 인생 버튼: 확인 뒤 새 아이를 뽑고 자기소개 창을 연다 */
setTimeout(()=>{const b=document.getElementById('restart');if(!b)return;
  b.onclick=async()=>{if(await ask('지금 인생을 버리고 새로 뽑을까요?')){try{localStorage.removeItem('god_life_v1')}catch(e){}const en=document.getElementById('end');if(en)en.hidden=true;newLife();await introSheet()}}},0);
