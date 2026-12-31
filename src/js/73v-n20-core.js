/* ===== 🧭 새 직업 루트 20개의 공통 틀 (N20) =====
 * 합쳐서 만든 직업과 이벤트가 적었던 직업에 5단계 루트를 붙인다. 한 직업 = 직업 등록(새 직업일 때) + 5단계 루트 + 갈림길 + 승진 이야기 4개 + 마지막 단계 이야기 + 일반 이벤트.
 * 선택지는 [라벨, 성공 문장] 만 적으면 능력치(스펙·인맥·멘탈)와 실패 문장이 자동으로 붙는다. */
const N20_LOSE=['준비가 부족한 부분이 드러나 결과가 아쉬웠다.','사람들의 마음을 다 얻지는 못해 아쉬움이 남았다.','마음이 흔들려 평소만큼 해내지 못했다.'];
const N20_DESC=['실력으로 승부해요','사람과 함께 풀어요','침착하게 버텨요'];
const N20_ST=['spec','social','mental'];
const N20_LIST=[];
const n20cv=o=>o.map((x,i)=>[x[0],x[2]||N20_DESC[i],N20_ST[i],x[1],x[3]||N20_LOSE[i]]);
function N20(d){
  const t=d.t;N20_LIST.push(d);
  if(d.njid){
    EXTRA_PICON[t]=d.ico;EXTRA_PLINE[t]=d.line;JOB_PLACE_EXTRA[t]=d.place;
    const p={id:d.njid,label:d.label,kind:d.kind||'hunt',title:t,seasons:d.seasons||4,need:d.need||0,diff:d.diff||0,pay:d.pay||500,bonus:d.bonus||2,hp:d.hp||0,desc:d.desc};
    (window.COMMON_PATHS=window.COMMON_PATHS||[]).push(p);
    DEX.push({id:'job:'+t,cat:'직업',ico:d.ico,name:t,rar:d.rar||3,hint:d.desc.split(' · ')[0]+'를 걷는 길',desc:d.line?d.line+'.':d.desc,test:()=>S.job&&S.job.title===t});
    EVENTS.push(ES('job_'+d.njid,2.2,s=>s.stage==='job'&&s.job&&s.job.title===t,()=>d.start[0],d.start[1]));
    JXACT[t]='job_'+d.njid;JOB_PLACE[t]=d.place;
  }
  NR(t,d.ico,d.stages,d.bonus,d.need,1,d.br.id);
  BR(t,d.br.id,d.br.head,d.br.text,d.br.opts);
  const BP=[[.4,.4,.42],[.34,.36,.38],[.28,.3,.32],[.24,.26,.28]],ML=[2,4,6,8];
  d.st.forEach((q,lv)=>RT(t,lv,q[0],q[1],q[2],'job',n20cv(q[3]),BP[lv],ML[lv]));
  NE(t,d.fin[0],d.fin[1],n20cv(d.fin[2]),d.fin[3]||5000,'job');
  for(const e of d.ev)NE(t,e[0],e[1],n20cv([e[2],e[3],e[4]]),e[5]||0,'job');
  DEX.push({id:'n20_'+(d.njid||d.t)+'_top',cat:'직업',ico:d.ico,name:d.stages[4],rar:5,hint:`${t} 루트를 끝까지 걷기`,desc:d.line?d.line+'.':`${t} 길의 끝, ${d.stages[4]} 자리에 올랐다.`,test:()=>rtOf(t).lv>=4});
}
