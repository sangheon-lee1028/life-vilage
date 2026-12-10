/* ===== 🎬 영화감독: 차기작 장르 선택 + 점점 세계적으로 유명해지는 위상 (인생 마을 전용) =====
 * 영화감독으로 일하는 동안 몇 달에 한 번 "무슨 영화를 찍을까?" 선택창이 뜬다. 로맨스·전쟁·스릴러·코미디·공포·사극·액션·SF·다큐 중 네 가지가 후보로 나오고,
 * 고른 장르의 세트에서 촬영 장면이 나온 뒤 개봉·영화제 결과가 위상(국내 신예 → 아시아 → 국제영화제 → 할리우드 → 세계적 거장)을 올린다. */
const DF_GENRES={
 romance:{ico:'💕',n:'로맨스',scene:'romance_set',box:.6,art:.45,desc:'벚꽃 아래 두 사람의 이야기 · 대중과 평단 모두 노려요'},
 war:{ico:'💥',n:'전쟁',scene:'war_set',box:.55,art:.72,desc:'제작비가 큰 대작 · 영화제에서 인정받기 좋아요'},
 thriller:{ico:'🕵️',n:'스릴러·범죄',scene:'storyboard_room',box:.6,art:.5,desc:'긴장과 반전 · 입소문이 빨라요'},
 comedy:{ico:'😂',n:'코미디',scene:'film_set',box:.72,art:.25,desc:'웃음으로 흥행 · 관객 수에 강해요'},
 horror:{ico:'👻',n:'공포',scene:'film_horror',box:.68,art:.3,desc:'낮은 제작비로 큰 흥행을 노려요'},
 period:{ico:'🏯',n:'사극',scene:'film_period',box:.6,art:.58,desc:'의상과 세트의 힘 · 해외에서도 통해요'},
 action:{ico:'💣',n:'액션 블록버스터',scene:'film_action',box:.82,art:.28,desc:'폭파와 추격 · 흥행 대박을 노려요'},
 sf:{ico:'🚀',n:'SF·판타지',scene:'greenscreen_stage',box:.66,art:.55,desc:'상상력의 세계 · 해외 팬이 생겨요'},
 docu:{ico:'🌍',n:'다큐·독립',scene:'location_street',box:.2,art:.85,desc:'진짜 이야기 · 상업적 성공은 작아도 영화제에서 빛나요'}
};
const DF_TIERS=[[0,'🎬 국내 신예 감독'],[16,'🏆 국내 흥행 감독'],[34,'🌏 아시아가 주목하는 감독'],[52,'🎞️ 국제영화제 단골 감독'],[70,'🌟 할리우드가 찾는 감독'],[88,'👑 세계적인 거장 감독']];
const dfTier=f=>{let t=0;DF_TIERS.forEach((x,i)=>{if(f>=x[0])t=i});return t};
W3_MAP.dir_plan={scene:'storyboard_room',pose:'idle'};
CH.sl_film={title:'🎬 차기작: 무슨 영화를 찍을까?',grid:1,
 text:s=>{const t=dfTier(s.dfFame||0);const n=(s.dfFilms||[]).length;
  const head=['작은 제작사에서 다음 작품을 기다리고 있다.','제작사들이 내 차기작을 두고 경쟁하고 있다.','아시아 곳곳의 투자자가 시나리오를 보내온다.','칸, 베를린, 베니스가 내 새 영화를 기다린다.','할리우드 스튜디오에서 시나리오 뭉치가 도착했다.','전 세계가 다음 영화를 기다린다. 무엇을 찍든 뉴스가 된다.'][t];
  return `🎬 지금까지 ${n}편을 찍었다. 위상: ${DF_TIERS[t][1]}\n${head} 이번에는 어떤 영화를 만들까?`},
 opts:s=>{const last=s.dfLast;const keys=Object.keys(DF_GENRES).filter(k=>k!==last);for(let i=keys.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[keys[i],keys[j]]=[keys[j],keys[i]]}
  return keys.slice(0,4).map(k=>({id:k,label:`${DF_GENRES[k].ico} ${DF_GENRES[k].n} 영화를 찍는다`,desc:DF_GENRES[k].desc}))}};
EVK.sl_film=[null,null,null,'dir_plan'];
const DF_APPLY=k=>()=>{
  const g=DF_GENRES[k];const t0=dfTier(S.dfFame||0);
  const q=Math.random()*.58+Math.min(.42,(S.spec||0)/100*.42);
  const bx=q*g.box*1.5,ar=q*g.art*1.5;
  let gain=0,outcome='flop',msg;
  const w=['한국에서','아시아 전역에서','세계 극장가에서','전 세계 극장가에서','할리우드 배급망을 타고 전 세계에서','전 세계에서'][t0];
  if(bx>=.6){gain+=8;outcome='big'}else if(bx>=.38){gain+=5;outcome='hit'}else if(bx>=.2){gain+=2;outcome='ok'}else gain-=2;
  let fest='';
  if(ar>=.52){gain+=8;fest='win'}else if(ar>=.34){gain+=4;fest='invite'}
  S.dfLast=k;(S.dfFilms=S.dfFilms||[]).push(k);S.dfFame=Math.max(0,Math.min(100,(S.dfFame||0)+gain));
  const t1=dfTier(S.dfFame);
  const festName=['단편영화제','부산국제영화제','도쿄·홍콩 영화제','칸 영화제','베를린 영화제','아카데미 시상식'][Math.min(5,t0+(fest?1:0))];
  if(outcome==='big')msg=`${g.ico} ${g.n} 영화가 ${w} 흥행 대박을 쳤다. 극장 앞에 줄이 길게 늘어섰다.`;
  else if(outcome==='hit')msg=`${g.ico} ${g.n} 영화가 ${w} 안정적으로 흥행했다. 제작사가 다음 작품을 먼저 물어 왔다.`;
  else if(outcome==='ok')msg=`${g.ico} ${g.n} 영화가 조용히 본전을 건졌다. 평은 갈렸지만 배운 게 많았다.`;
  else msg=`${g.ico} ${g.n} 영화가 흥행에 실패했다. 한동안 투자자 전화가 뜸해졌다.`;
  if(fest==='win')msg+=` ${festName}에서 상을 받았다! 트로피를 든 손이 떨렸다.`;
  else if(fest==='invite')msg+=` ${festName}에 초청되어 레드카펫을 걸었다.`;
  if(t1>t0)msg+=`\n🌟 위상이 올랐다: ${DF_TIERS[t1][1]}!`;
  S.hist.push(`${S.year} 🎬 ${g.n} 영화${outcome==='big'?' 흥행 대박':outcome==='flop'?' 흥행 실패':''}${fest==='win'?` · ${festName} 수상`:fest==='invite'?` · ${festName} 초청`:''}`);
  if(t1>t0)S.hist.push(`${S.year} 🌟 ${DF_TIERS[t1][1]}`);
  const money=outcome==='big'?200*(t0+1):outcome==='hit'?90*(t0+1):outcome==='flop'?-0:30;
  applyFx({happy:outcome==='flop'?-3:5,spec:outcome==='flop'?1:3,social:fest?3:1,mental:outcome==='flop'?-2:1,money});
  S.dfShoot=2;S.dfScene=g.scene;S.dfPrem=fest?'red_carpet':(outcome==='big'||outcome==='hit')?'cinema':null;
  return msg;
};
APPLY.sl_film={};for(const k of Object.keys(DF_GENRES))APPLY.sl_film[k]=DF_APPLY(k);
DEX.push({id:'sl_film_war',cat:'직업',ico:'💥',name:'전쟁 영화 감독',rar:3,hint:'영화감독으로 전쟁 영화를 촬영하기',desc:'연기와 폭음 속에서 레디, 액션을 외쳤다.',test:()=>!!(S&&(S.dfFilms||[]).includes('war'))});
DEX.push({id:'sl_film_romance',cat:'직업',ico:'💕',name:'로맨스 영화 감독',rar:2,hint:'영화감독으로 로맨스 영화를 촬영하기',desc:'꽃잎이 흩날리는 거리에서 두 사람의 장면을 담았다.',test:()=>!!(S&&(S.dfFilms||[]).includes('romance'))});
DEX.push({id:'sl_film_world',cat:'직업',ico:'👑',name:'세계적인 거장 감독',rar:5,hint:'영화감독으로 세계적인 거장이 되기',desc:'어느 나라에서든 내 이름만으로 영화가 개봉됐다.',test:()=>!!(S&&(S.dfFame||0)>=88)});
(function(){
  const _tk=hookIn('tick');
  _tk.wrap=function(){
    const r=_tk.apply(this,arguments);
    try{
      if(!S||S.over||S.stage!=='job'||!S.job||S.job.title!=='영화감독')return r;
      if(!S.pending&&(S.dfShoot>0||S.dfPrem)&&V.act){
        const sc=S.dfShoot>0?S.dfScene:S.dfPrem;
        const scenes=W3D.scenes?W3D.scenes():null;
        if(!scenes||scenes[sc]){const key='wk:'+sc;if(!W3_MAP[key])W3_MAP[key]={scene:sc,pose:'idle'};V.act=key;V.start=performance.now();V.until=V.start+SCENE_MS}
        if(S.dfShoot>0)S.dfShoot--;else S.dfPrem=null;
        return r;
      }
      if(S.pending)return r;
      if(S.dfCool>0){S.dfCool--;return r}
      if((S.dfFilms||[]).length>=14)return r;
      if(Math.random()<.3){S.pending='sl_film';S.dfCool=3}
    }catch(e){console.warn('director-films',e)}
    return r;
  };
})();
