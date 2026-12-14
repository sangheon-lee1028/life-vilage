/* ===== 행동 유효성/순종/자유 선택 ===== */
function invalid(a){
  const st=S.stage;
  if(a==='parttime'&&S.year-2000<17)return '아직 알바를 할 나이가 아니야… (고등학생부터)';
  if((a==='quit'||a==='jobchange'||a==='promote'||a==='sidejob')&&S.job&&S.job.tier==='정치')return '의원직은 임기 중에 그만두거나 바꿀 수 없어… (정치 루트는 계속 이어가요)';
  if((a==='quit'||a==='jobchange'||a==='promote'||a==='sidejob'||a==='startup')&&S.job&&(S.job.tier==='종교'||S.job.tier==='수행'))return '성직의 길에서는 그럴 수 없어… (성직 루트 패널에서 내려놓을 수 있어요)';
  if(a==='clergy'&&S.year-2000<19)return '아직 성직의 길을 걷기엔 일러… (19세부터)';
  if(a==='cultlead'&&!S.lead)return '운영하는 교단이 없는데…';
  if(a==='politics'&&S.year-2000<18)return '아직 정치에 뛰어들기엔 일러… (18세부터)';
  if(a==='gamble'&&S.year-2000<19)return '아직 도박을 할 나이가 아니야… (19세부터)';
  if(a==='dui'){if(S.year-2000<19)return '아직 운전할 나이가 아니야…';if(!S.license)return '운전면허가 없는데…'}
  if(a==='affair'&&!S.partner)return '곁에 연인이 없는데…';
  if(a==='scam'&&S.year-2000<19)return '아직 그런 제안이 올 나이가 아니야…';
  if(a==='leave'){if(st!=='univ')return '대학생이 아닌데…';if(S.onLeave>0)return '이미 휴학 중이야.';if((S.univT||0)<2)return '입학한 지 얼마 안 됐어. 조금 더 다니자.'}
  if(a==='comeback'&&!(st==='univ'&&S.onLeave>0))return '휴학 중이 아니야.';
  if(a==='changemajor'){if(st!=='univ')return '대학생이 아닌데…';if(S.onLeave>0)return '휴학 중에는 전과할 수 없어.';if(!S.major)return '아직 학과가 정해지지 않았어.'}
  if((a==='bizgrow'||a==='bizclose')&&!(st==='biz'&&S.biz))return '운영하는 가게가 없는데…';
  if(a==='promote'){if(st!=='job')return '다니는 회사가 없는데…';if(S.promoCool>0)return '방금 도전했어. 조금 더 성과를 쌓자.'}
  if(a==='sidejob'){if(st!=='job')return '다니는 회사가 없는데…';if(S.side)return '이미 부업을 하고 있어.'}
  if(a==='reform'&&!(S.delinqRoute||(S.delinq||0)>=8||S.felony))return '딱히 바로잡을 일이 없는데…';
  if(a==='asset'&&S.year-2000<19)return '아직 어려서 못 해… (19세부터)';
  if(a==='familyplan'){if(!S.married)return '결혼한 상태가 아니야. (결혼 후에 가족을 계획해요)';if(S.year-2000<19)return '아직 가족을 늘리기엔 일러… (19세부터)'}
  if(a==='breakup'){if(!S.partner)return '헤어질 연인이 없는데…';if(S.married)return '이미 결혼했어. (파혼·이혼을 말해 주세요)'}
  if(a==='divorce'&&!S.married)return '결혼한 상태가 아니야.';
  if((a==='quit'||a==='jobchange')&&st!=='job')return '다니는 회사가 없는데…';
  if(a==='moveout'){if(S.year-2000<19)return '아직 독립하기엔 일러… (19세부터)';if(S.married)return '결혼해서 이미 따로 살고 있어.'}
  if((a==='abroad'||a==='transfer')&&st!=='univ')return '대학생이 아닌데…';
  if(a==='transfer'&&S.tier==='서울대')return '이미 가장 높은 대학에 다니고 있어.';
  if(a==='transfer'&&(S.univT||0)<2)return '입학한 지 얼마 안 됐어. 조금 더 다니자.';
  if(a==='bully'){if(!S.male)return '괴롭힐 상대가 없어… (남학생 일탈 루트)';if(!['middle','high','army'].includes(st))return '지금은 그럴 상대가 없어…';if(S.health<55)return '힘이 약해서 엄두가 안 나… (체력 55 이상)'}
  if(st==='prison'&&!['study','exercise','rest','die','selfend','prlife'].includes(a))return '교도소(소년원)에서는 그건 못 해…';
  if(a==='prlife'&&st!=='prison')return '수감 중이 아니에요';
  if((a==='club'||a==='hunting'||a==='blind')&&S.year-2000<19)return '아직 성인이 아니야… (19세부터)';
  if(a==='gwating'&&st!=='univ')return '과팅은 대학생이 되어야 할 수 있어…';
  if(a==='steal')return '그런 일은 하지 않아.';
  if(a==='murder'&&!S.delinqRoute)return '아직 그런 일까지 저지를 마음은 없어… (일탈 루트에서만)';
  if(a==='murder'&&(S.delinq||0)<40)return '아직 그 선을 넘을 정도는 아니야…';
  if(a==='family'&&!(S.kidsList&&S.kidsList.length))return '아직 함께할 아이가 없어…';
  if(a==='hit'&&S.health<40)return '힘이 없어서 엄두가 안 나… (체력 40 이상)';
  if(a==='dvhome'&&!(S.partner||(S.kidsList&&S.kidsList.length)))return '함께 사는 가족이 없는데…';
  if(a==='confess'&&S.partner)return '이미 연인이 있는데…?';
  if(a==='marry'){if(S.married)return '이미 결혼했는데?';if(!S.partner)return '결혼할 사람이 없는데…';if(S.year-2000<18)return '아직 결혼할 나이가 아니야. (2018년, 18세부터)'}
  if(a==='startup')return '창업의 길은 없어졌어.';
  if(a==='dropout'&&!['middle','high','univ'].includes(st))return '이미 학교 밖에 있는데…?';
  if(st==='army'&&!['study','exercise','rest','jobprep','hangout','smoke','drink','murder','bully','hit','die','selfend'].includes(a))return '여긴 군대야… 그건 못 해.';
  if(a==='jobprep'&&['middle','high'].includes(st)&&S.year<2018)return '스펙은 아직 이르지 않나?';
  return null;
}
function obeyChance(a){return 1; // 신의 명령은 절대적
  let p=.25+S.docile/200+S.trust/200;
  if(S.likes.includes(a))p+=.2; if(S.dislikes.includes(a))p-=.25;
  if(S.mental<30)p-=.1; p-=.12*(S.cmds-1);
  if(a==='dropout')p-=.25;
  return cl(p,.08,.95);
}
function freeChoice(){
  const st=S.stage,opts=[];
  const add=(a,w)=>{if(!invalid(a)&&a!=='dropout')opts.push([a,w])};
  ['study','exercise','parttime','rest','hangout','travel','date','game','jobprep'].forEach(a=>add(a,S.likes.includes(a)?6:S.dislikes.includes(a)?1:3));
  if(S.mental<35)add('rest',10); if(S.health<35)add('rest',8); if(S.money<20)add('parttime',8);
  if(S.delinqRoute&&['middle','high','army'].includes(st))add('hit',3);
  if(S.kidsList&&S.kidsList.length)add('family',4);
  if(!['army','prison'].includes(st)){add('shop',2);add('hobby',2);add('concert',1);if(S.pet)add('pet',4)}
  if(hasT('diligent'))add('study',4);if(hasT('lazy')){add('rest',5);add('game',4)}if(hasT('extro'))add('hangout',4);if(hasT('shy')){add('game',3);add('rest',2)}if(hasT('adventurous')){add('travel',3);add('exercise',2)}if(hasT('careful'))add('parttime',2);
  add('amuse',2);add('pool',2);if(S.year-2000>=19){add('club',1);if(!S.partner){add('hunting',1);add('blind',2)}}if(st==='univ'&&!S.partner)add('gwating',3);if(S.delinqRoute){add('smoke',5);add('drink',3);if(S.male)add('bully',5)}
  if(['middle','high'].includes(st)){add('study',3)} if(st==='hunt')add('jobprep',6); if(st==='prep'||st==='grad')add('study',10);
  if(['dropM','dropH','gap'].includes(st)){add('parttime',3)}
  const tot=opts.reduce((s,o)=>s+o[1],0);let r=Math.random()*tot;
  for(const[a,w]of opts){if((r-=w)<=0)return a}
  return 'rest';
}

