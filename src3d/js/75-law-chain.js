/* ===== ⚖️ 법조인 루트: 수습 변호사 → 변호사 → 검사 → 판사 → 법원장 한 줄로 올라간다 (인생 마을 전용) =====
 * 수습 변호사로 시작해 '변호사'가 되고, 변호사로서 한 번 더 인정받으면 검사로, 검사로서 한 번 더 인정받으면 판사로 자리를 옮긴다.
 * 판사는 판사로 세 번 승진한 끝에 법원장에 이르고, 그것이 마지막 자리다. 옮길 때마다 새 직업의 루트(갈림길·승진 이야기·일터 장면)가 이어진다. */
ROUTES['변호사'].stages=['수습 변호사','변호사','변호사','변호사','변호사'];
ROUTES['검사'].stages=['검사','검사','검사','검사','검사'];
ROUTES['판사'].stages=['판사','판사','판사','법원장','법원장'];
ROUTES['판사'].need[3]={spec:80,m:10};   /* 부장 단계 뒤 '법원장'이 사다리의 끝 */
const SL_LAW_CHAIN={'변호사':['검사',0,'🏛️','변호사로서 인정받아 검찰로 자리를 옮겼다. 이제 법정 반대편, 수사와 기소의 자리에 선다.',2],'검사':['판사',0,'🔨','검사로서의 경력을 인정받아 법관으로 임용됐다. 이제 법대 위에서 판결문을 쓰는 자리에 선다.',1]};
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(!S||S.over||S.stage!=='job'||!S.job||S.pending)return r;
      const t=S.job.title,c=SL_LAW_CHAIN[t];
      if(!c||S['slChain_'+t]||rtOf(t).lv<c[4])return r;
      S['slChain_'+t]=1;
      const nt=c[0];
      S.job.title=nt;S.title=nt;S.job.pay=Math.max(S.job.pay||0,nt==='판사'?1250:1300);
      rtSet(nt,{lv:c[1],m:0,cool:0,branch:null});
      S.hist.push(`${S.year} ${c[2]} ${nt}(으)로 자리를 옮겼다`);
      addLog(`${c[2]} ${c[3]}`,'big');applyFx({happy:6,mental:2});
      try{lifePic(c[2],`${t}에서 ${nt}으로`,4,[])}catch(e){}
    }catch(e){console.warn('law-chain',e)}
    return r;
  };
})();
