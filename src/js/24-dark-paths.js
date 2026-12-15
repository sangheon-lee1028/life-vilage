/* ===== 빚과 도박 성향의 뒷일 ===== */
/* ---------- 빚 ---------- */
function addDebt(n){S.debt=(S.debt||0)+n}
function loseMoney(n){const pay=Math.min(S.money,n);S.money-=pay;if(n>pay)addDebt(n-pay)}
function debtUpkeep(){
  if(!(S.debt>0)||['army','prison'].includes(S.stage))return;
  S.debt=Math.round(S.debt*1.06);
  const pay=Math.min(S.money,Math.max(30,Math.round(S.debt*.25)),S.debt);S.money-=pay;S.debt-=pay;
  if(S.debt>0){S.mental=cl(S.mental-2);S.happy=cl(S.happy-1)}
  if(S.debt<=0){S.debt=0;addLog('💸 빚을 모두 갚았다. 오랜만에 숨통이 트였다.','ev')}
  if(S.debt>=800&&Math.random()<.25){addLog('독촉 전화가 쉴 새 없이 걸려 온다. 가족에게도 소문이 퍼졌다. (멘탈 -4, 인맥 -3)','ev');S.mental=cl(S.mental-4);S.social=cl(S.social-3)}
}
/* ---------- 패널 (폭력 조직·교단) ---------- */
DETAIL.dark2={group:true,title:'🌑 어두운 길 (선택에는 큰 대가가 따라요)',opts:()=>[
 GOX('clergy','🌑 사이비 교단 세우기 (교주 루트)','신도를 모아 교단을 세워요 · 큰 위험·큰 대가','found',()=>S.lead?'이미 교단이 있어요':(S.year-2000<20?'만 20세부터':(S.social<45?'사람을 끌어당기는 힘이 필요해요 (인맥 45)':null)))]};

/* tick: 도박에 빠진 사람의 충동 */
function darkUpkeep(){
  if(S.gambling&&!['army','prison'].includes(S.stage)&&Math.random()<.4){const l=ri(60,220);loseMoney(l);S.mental=cl(S.mental-3);addLog(`참지 못하고 또 도박을 하고 말았다. 후회가 밀려온다. (-${l}만원, 멘탈 -3)`,'ev')}
}
EVENTS.push(
ES('sad',3,s=>civ(s)&&s.gambling,s=>`통장 잔액을 확인하고 한참을 멍하니 있었다. 이 길에서 벗어나야 한다. (멘탈 -4)`,{mental:-4}),
ES('tuition',2,s=>civ(s)&&(s.debt||0)>0,s=>`빚 독촉 문자가 또 왔다. 숨이 막혀 왔다. (멘탈 -3)`,{mental:-3}),
ES('counseling',2,s=>civ(s)&&(s.addict||0)===0&&s.hist&&s.hist.some(h=>h.includes('도박 중독 상담')),s=>`중독 상담 모임에서 같은 아픔을 겪은 사람들을 만났다. 혼자가 아니라는 사실이 큰 힘이 된다. (멘탈 +3, 인맥 +2)`,{mental:3,social:2}),
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
