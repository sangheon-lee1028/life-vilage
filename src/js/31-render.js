/* ===== 렌더 ===== */
const $=id=>document.getElementById(id);
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),3800)}
function render(){
  $('date').textContent=`${dateLabel()} (${SEASONS[S.season]})`;
  $('stage').textContent=`${label()} · ${Math.min(S.year-2000,AGE_CAP)}세`;
  $('orbs').innerHTML=Array.from({length:MAX_POWER},(_,i)=>`<span class="orb ${i<S.power?'':'off'}"></span>`).join('');
  const dpr=S.dep>0||S.crisis>0||S.mental<=22;
  const m=dpr?'😞':S.happy>=70?'😄':S.happy>=40?'🙂':S.happy>=20?'😐':'😢';
  const sch=['middle','high'].includes(S.stage);
  $('avatar').innerHTML=`${S.male?(sch?'👦':'👨'):(sch?'👧':'👩')}<small>${m}</small>`;
  $('name').textContent=S.full;
  $('meta').textContent=`${S.male?'남':'여'} · ${S.region||''} · ${fam().icon} · 💰 ${S.money}만원${S.debt>0?' · 💸 빚 '+S.debt+'만원':''}${S.married?' · 💍 결혼'+(S.kids?' · 👶'+S.kids:''):S.partner?' · 💕 연애 중':''}`;
  $('trait').textContent=`${(S.traits||[]).map(t=>TRAITS[t].ico+' '+TRAITS[t].n).join(' · ')}${(S.traits&&S.traits.length)?'  |  ':''}좋아함: ${S.likes.map(a=>ACT[a].n).join(', ')}  |  신뢰 ${S.trust}`+(S.dream?`  |  꿈: ${S.dream}`:'');
  $('stats').innerHTML=STAT.map(([k,l])=>`<div class="st">${l} ${S[k]}<div class="bar"><i class="${S[k]>=70?'hi':S[k]<=25?'lo':''}" style="width:${S[k]}%"></i></div></div>`).join('');
  $('bubble').innerHTML=`<b>${S.name}</b>: ${S.speech||'…'}`;
  $('hist').innerHTML=S.hist.map(x=>`<li>${x}</li>`).join('');
  const TOTM=(END_YEAR-START_YEAR)*12,done=Math.min(TOTM,((S.year-2013)*4+S.season)*3+(S.mo||0)),pct=Math.round(done/TOTM*100);
  $('situ').innerHTML=`<div class="st">${AGE_CAP}세까지 ${done}/${TOTM}개월 (${pct}%)<div class="bar"><i style="width:${pct}%"></i></div></div>
    <p><b>${label()}</b> · ${S.year-2000}세</p>
    <p>🌏 ${S.region||'?'} 출신 · ${fam().icon} ${fam().label}</p>
    ${S.look?`<p>🪞 ${lookText(S.look)}</p>${S.stage==='job'&&S.job?`<p>🏅 직업 평판 ${repStars()}</p>`:''}${typeof routeText==='function'?routeText():''}${typeof eraText==='function'?eraText():''}${S.stk?`<p>📈 주식 ${S.stk.val}만원 (${stkPct()>=0?'+':''}${stkPct()}%)</p>`:''}`:''}
    <p>💰 자금 ${S.money}만원${S.debt>0?` <span style="color:#e0605a">· 💸 빚 ${S.debt}만원</span>`:""}</p>
    ${(S.kidsList&&S.kidsList.length)?`<p>👶 ${S.kidsList.map(k=>`${k.name}(${S.year-k.born}세·유대 ${Math.round(k.bond)})`).join(' · ')}${S.parenting?' · 육아: '+({self:'직접',daycare:'돌봄 서비스',family:'양가 도움'}[S.parenting]):''}</p>`:''}
    ${S.biz?`<p>🏪 ${S.biz.type}${S.biz.mode==='franchise'?' (프랜차이즈)':''} · 직원 ${S.biz.staff||0}명${(S.biz.branches||1)>1?' · '+S.biz.branches+'호점':''}${S.biz.delivery?' · 🛵 배달':''}</p>`:''}${(S.stage==='trainee'&&S.trainee)?`<p>🍳 장사 수련 ${Math.min(S.trainee.skill,12)}/12</p>`:''}
    ${S.stage==='prison'&&S.prison?`<p class="warn">⛓️ ${prisonName(S.prison)} 수감 ${S.prison.left}/${S.prison.total}계절 남음 · 품행 ${S.prison.conduct===undefined?50:S.prison.conduct}(${prRank(S.prison.conduct===undefined?50:S.prison.conduct)})${S.prison.added?` · 추가 형량 +${S.prison.added}`:''}${S.prison.hole>0?' · 🔒 독방':''}</p>`:S.felony?'<p>⛓️ 전과가 있어요</p>':''}${(S.delinq>0||S.smoke>0||S.drink>0||S.record>0)?`<p>😈 일탈 ${S.delinq||0}${S.smoke>0?' · 🚬 '+S.smoke:''}${S.drink>0?' · 🍺 '+S.drink:''}${S.record?' · 📋 생활기록부 '+S.record:''}</p>`:''}
    ${S.lead?`<p>🌑 ${S.lead.name} · 신도 ${S.lead.followers}명 · 충성 ${S.lead.loyalty} · 위험 ${Math.round(S.lead.risk)} · 평판 ${S.lead.rep||0} · 카리스마 ${S.lead.charm||0} · 헌금 ${S.lead.fund}만원${(S.lead.mem||[]).filter(m=>!m.ruined).slice(0,3).map(m=>`<br>· ${m.n}(${m.job}): ${m.story}`).join('')}</p>`:''}
    <p>${S.partner?'💕 연인이 있어요':'💔 연애 중이 아니에요'}</p>
    <p>⏭ 이번 달 예정: ${S.queued?ACT[S.queued].i+' '+ACT[S.queued].n:'없음 (주인공 마음대로)'}</p>
    ${S.crisis>0?'<p class="warn">⚠️ 주인공이 매우 힘들어해요. 💌 응원이 필요해요.</p>':S.dep>0?'<p class="warn">🌧️ 우울한 시기를 지나고 있어요.</p>':''}`;
  const qn=S.queued?`${ACT[S.queued].i} ${ACT[S.queued].n}`:'없음 (자유행동)';
  $('hint').textContent=(S.crisis>0?'⚠️ 주인공이 많이 힘들어 보여요. 💌 응원이 닿지 않으면 최악의 일이 생길 수 있어요. (현실에서 힘든 마음이 든다면 자살예방 상담전화 109)\n':S.dep>0?'🌧️ 주인공이 우울한 시기를 보내고 있어요. 💌 응원이 도움이 돼요.\n':'')+($('next3')?'':`이번 계절 예정 행동: ${qn} · 속삭임은 계절당 ${MAX_POWER}번까지, 너무 자주 하면 주인공이 지쳐요.`);
  renderQuick();
  const dis=S.power<1||S.over;
  $('send').disabled=dis;document.querySelectorAll('.clicks button,.quick button').forEach(b=>b.disabled=dis);
  $('next').disabled=S.over||!!S.pending;
  {const n3=$('next3'),n12=$('next12'),dis=S.over||!!S.pending||!!window.__skip3||!!window.__auto;if(n3)n3.disabled=dis;if(n12)n12.disabled=dis;const nx=$('next');if(nx&&window.__auto)nx.disabled=true}
  showChoice();
  $('log').innerHTML=S.log.slice(0,60).map(t=>`<div class="turn"><h4>${t.h==='__now'?'✨ 지금':t.h}</h4>${t.l.map(x=>`<p class="${x.c||''}">${x.t}</p>`).join('')}</div>`).join('')||'<p class="hint">아직 기록이 없어요. 한 계절을 지켜보세요.</p>';
  $('mode').textContent=AI_ON?'🤖 AI 해석 켜짐 — 자유롭게 문장을 입력해보세요':'📖 짧게 입력하세요 — 예: 공부해, 헬스장 가, 고백해, 일본 여행 가';
}

