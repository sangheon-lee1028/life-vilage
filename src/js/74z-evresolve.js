/* 이벤트 장면 목록을 이벤트 id 와 이어 주고, 3D 쪽(EVV)에 변형 장면을 등록한다 */
(function(){
  const CAMS=['wide','left','right','close'],STATC={spec:'close',social:'wide',mental:'low',health:'high'},STATK={spec:'docs',social:'crowd',mental:'lamp',health:'dust'};
  const hs=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h};
  /* 행동: 이벤트 성격(소품)·선택지 능력치·직업에 따라 서 있는 자세를 다르게 고른다 */
  const STAGE_POSE={'가수':'sing','래퍼':'sing','아이돌':'dance','마술사':'act','곡예사':'dance','미스코리아':'wave'};
  const STAGE_BASE=['concert_hall','music_show','cc_fest','cc_rap','magic_stage','miss_stage','circus_tent','star_practice','red_carpet','magic_bar'];
  const has=(kl,...a)=>a.some(x=>kl.includes(x));
  function pickPose(job,base,mood,kl,st,j,explicit){
    if(explicit&&explicit!=='idle')return explicit;
    const dark=mood==='dim'||mood==='night';
    if(job&&STAGE_POSE[job]&&STAGE_BASE.includes(base)&&has(kl,'spot','neon','crowd','flash')){
      if(j===3||st==='spec'||st==='health')return STAGE_POSE[job];
      return st==='social'?'wave':'gaze';
    }
    if((job==='바리스타')&&(st==='spec'||j===3)&&has(['shop_cafe','cafe_champ','coffee_farm'],base))return 'stir';
    if(j===3){
      if(has(kl,'alarm'))return 'flinch';
      if(has(kl,'confetti','trophy','clap'))return 'clap';
      if(has(kl,'camera','press','flash','boss','crowd','heart','chat'))return 'wave';
      if(has(kl,'screen','server','desk','stack','clock'))return 'typing';
      if(has(kl,'docs','books','board'))return 'readst';
      return 'gaze';
    }
    if(st==='spec')return has(kl,'screen','server','desk','stack')?'typing':'readst';
    if(st==='social')return has(kl,'confetti','trophy','clap')?'clap':'wave';
    if(st==='mental')return (dark&&has(kl,'rain','heart','bed','alarm','phone','snow'))?'sad':'gaze';
    if(st==='health')return 'lift';
    return 'gaze';
  }
  /* ⚡ 재능별 게임 코드는 나중에 불러오므로(97b), 그때 새로 생긴 이벤트도 장면과 이을 수 있게 여러 번 부를 수 있다.
   *    이미 이은 줄은 다시 하지 않는다. 처음 한 번만 못 찾은 줄을 EVMISS 에 적는다. */
  let n=0,first=true;const linked=new Set();
  function resolve(){
  evSpread();
  EVD.forEach((row,ri)=>{if(linked.has(ri))return;const [job,qt,spec]=row;
    if(job==='-'){if((JSTORY[qt]||[]).some(q=>CH[q.id]&&CH[q.id].title.includes(spec))){n++;linked.add(ri)}return}
    const ids=job===null?[qt]:[...(JSTORY[job]||[]).map(q=>q.id),...((RTID[job]||[]).filter(Boolean))];
    const id=job===null?(CH[qt]?qt:null):ids.find(i=>CH[i]&&CH[i].title.includes(qt));
    if(!id){if(first)EVMISS.push(job+'|'+qt);return}
    linked.add(ri);if(!first){const mi=EVMISS.indexOf(job+'|'+qt);if(mi>=0)EVMISS.splice(mi,1)}
    const [base,mood,kits,sign,pose,outfit]=spec.split('|'),kl=(kits||'').split('+').filter(Boolean);
    const keys=[];n++;
    for(let j=0;j<4;j++){
      const key='ev'+n+'_'+j,st=j<3?((EVSTAT[id]&&EVSTAT[id][j])||['spec','social','mental'][j]):'';
      const k2=kl.slice();if(st&&STATK[st]&&!k2.includes(STATK[st])&&!(st==='social'&&k2.includes('press')))k2.push(STATK[st]);
      let md=mood||'';if(st==='mental'&&!md)md='dim';
      const cam=j<3?(STATC[st]||'close'):CAMS[hs(key)%4];
      W3_MAP[key]={scene:base,pose:pickPose(job,base,md,kl,st,j,pose),v:key,o:outfit||''};if(md)W3_MOOD[key]=md;
      EVV.push({key,base,kits:k2,sign:j<3?sign:sign,cam});keys.push(key);
    }
    EVK[id]=keys;
  });first=false}
  resolve();
  window.evResolveMore=resolve;
})();
