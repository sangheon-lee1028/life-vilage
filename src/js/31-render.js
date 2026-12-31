/* ===== 렌더 ===== */
const $=id=>document.getElementById(id);
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),3800)}
function render(){
  $('date').textContent=`${dateLabel()} (${SEASONS[S.season]})`;
  $('stage').textContent=`${label()} · ${Math.min(S.year-2000,AGE_CAP)}세`;
  const dpr=S.dep>0||S.crisis>0||S.mental<=22;
  const m=dpr?'😞':S.happy>=70?'😄':S.happy>=40?'🙂':S.happy>=20?'😐':'😢';
  const sch=['middle','high'].includes(S.stage);
  $('avatar').innerHTML=`${S.male?(sch?'👦':'👨'):(sch?'👧':'👩')}<small>${m}</small>`;
  $('name').textContent=S.full;
  $('meta').textContent=`${S.male?'남':'여'} · ${S.region||''} · ${fam().icon} · 💰 ${S.money}만원${S.debt>0?' · 💸 빚 '+S.debt+'만원':''}${S.married?' · 💍 결혼'+(S.kids?' · 👶'+S.kids:''):S.partner?' · 💕 연애 중':''}`;
  $('trait').textContent=`${(S.traits||[]).map(t=>TRAITS[t].ico+' '+TRAITS[t].n).join(' · ')}${(S.traits&&S.traits.length)?'  |  ':''}좋아함: ${S.likes.map(a=>ACT[a].n).join(', ')}  |  신뢰 ${S.trust}`+(S.dream?`  |  꿈: ${S.dream}`:'');
  $('stats').innerHTML=STAT.map(([k,l])=>`<div class="st">${l} ${S[k]}<div class="bar"><i class="${S[k]>=70?'hi':S[k]<=25?'lo':''}" style="width:${S[k]}%"></i></div></div>`).join('');
  $('bubble').innerHTML=`<b>${S.name}</b>: ${S.speech||'…'}`;
  if(window.statPop)statPop();   // 바뀐 능력치를 주인공 머리 위에 띄운다(3D 화면)
  $('hist').innerHTML=S.hist.slice().reverse().map(x=>`<li>${x}</li>`).join('');
  const TOTM=(END_YEAR-START_YEAR)*12,done=Math.min(TOTM,((S.year-START_YEAR)*4+S.season)*3+(S.mo||0)),pct=Math.round(done/TOTM*100);
  $('situ').innerHTML=`<div class="st">${AGE_CAP}세까지 ${done}/${TOTM}개월 (${pct}%)<div class="bar"><i style="width:${pct}%"></i></div></div>
    <p><b>${label()}</b> · ${S.year-2000}세</p>
    <p>${S.region||'?'} 출신 · ${fam().icon} ${fam().label}</p>
    ${S.look?`<p>외모 ${gradeName(S.look.grade,S.male)}</p>${S.stage==='job'&&S.job?`<p>🏅 직업 평판 ${repStars()}</p>`:''}${typeof routeText==='function'?routeText():''}${typeof eraText==='function'?eraText():''}${S.stk?`<p>📈 주식 ${S.stk.val}만원 (${stkPct()>=0?'+':''}${stkPct()}%)</p>`:''}`:''}
    <p>💰 자금 ${S.money}만원${S.debt>0?` <span style="color:#e0605a">· 💸 빚 ${S.debt}만원</span>`:""}</p>
    ${(S.kidsList&&S.kidsList.length)?`<p>👶 ${S.kidsList.map(k=>`${k.name}(${S.year-k.born}세·유대 ${Math.round(k.bond)})`).join(' · ')}${S.parenting?' · 육아: '+({self:'직접',daycare:'돌봄 서비스',family:'양가 도움'}[S.parenting]):''}</p>`:''}
    
    ${S.stage==='prison'&&S.prison?`<p class="warn">⛓️ ${prisonName(S.prison)} 수감 ${S.prison.left}/${S.prison.total}계절 남음${S.prison.added?` · 추가 형량 +${S.prison.added}`:''}${S.prison.hole>0?' · 🔒 독방':''}</p>`:S.felony?'<p>⛓️ 전과가 있어요</p>':''}${(S.delinq>0||S.smoke>0||S.drink>0||S.record>0)?`<p>😈 일탈 ${S.delinq||0}${S.smoke>0?' · 🚬 '+S.smoke:''}${S.drink>0?' · 🍺 '+S.drink:''}${S.record?' · 📋 생활기록부 '+S.record:''}</p>`:''}
    ${S.lead?`<p>🌑 ${S.lead.name} · 신도 ${S.lead.followers}명 · 충성 ${S.lead.loyalty} · 위험 ${Math.round(S.lead.risk)} · 평판 ${S.lead.rep||0} · 카리스마 ${S.lead.charm||0} · 헌금 ${S.lead.fund}만원${(S.lead.mem||[]).filter(m=>!m.ruined).slice(0,3).map(m=>`<br>· ${m.n}(${m.job}): ${m.story}`).join('')}</p>`:''}
    <p>${S.married?'💍 결혼':S.partner?'연애 중':'연애 x'}</p>
    ${S.crisis>0?'<p class="warn">⚠️ 주인공이 매우 힘들어해요.</p>':S.dep>0?'<p class="warn">🌧️ 우울한 시기를 지나고 있어요.</p>':''}`;
  document.querySelectorAll('.clicks button,.quick button').forEach(b=>b.disabled=dis);
  showChoice();
  $('log').innerHTML=S.log.filter(t=>t.h!=='__now').slice(0,60).map(t=>`<div class="turn"><h4>${t.h==='__now'?'✨ 지금':t.h}</h4>${t.l.map(x=>`<p class="${x.c||''}">${x.t}</p>`).join('')}</div>`).join('')||'<p class="hint">아직 기록이 없어요. 한 계절을 지켜보세요.</p>';
}

