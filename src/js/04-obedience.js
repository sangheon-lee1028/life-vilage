/* ===== 행동 유효성/순종/자유 선택 ===== */
function invalid(a){
  const st=S.stage;
  if(!ACT[a])return '그런 길은 없어졌어.';
  if(a==='parttime'&&S.year-2000<17)return '아직 알바를 할 나이가 아니야… (고등학생부터)';
  if(a==='familyplan'){if(!S.married)return '결혼한 상태가 아니야. (결혼 후에 가족을 계획해요)';if(S.year-2000<19)return '아직 가족을 늘리기엔 일러… (19세부터)'}
  if(st==='prison'&&!['study','exercise','rest'].includes(a))return '교도소(소년원)에서는 그건 못 해…';
  if((a==='club'||a==='hunting'||a==='blind')&&S.year-2000<19)return '아직 성인이 아니야… (19세부터)';
  if(a==='gwating'&&st!=='univ')return '과팅은 대학생이 되어야 할 수 있어…';
  if(a==='family'&&!(S.kidsList&&S.kidsList.length))return '아직 함께할 아이가 없어…';
  if(a==='confess'&&S.partner)return '이미 연인이 있는데…?';
  if(a==='marry'){if(S.married)return '이미 결혼했는데?';if(!S.partner)return '결혼할 사람이 없는데…';if(S.year-2000<20)return '아직 결혼할 나이가 아니야. (20살부터)'}
  if(st==='army'&&!/^mil_/.test(a)&&!['study','exercise','rest','jobprep','hangout'].includes(a))return '여긴 군대야… 그건 못 해.';
  if(a==='jobprep'&&['middle','high'].includes(st)&&S.year<2018)return '스펙은 아직 이르지 않나?';
  return null;
}
function freeChoice(){
  const st=S.stage,opts=[];
  const add=(a,w)=>{if(!invalid(a))opts.push([a,w])};
  ['study','exercise','parttime','rest','hangout','travel','date','game','jobprep'].forEach(a=>add(a,S.likes.includes(a)?6:S.dislikes.includes(a)?1:3));
  if(S.mental<35)add('rest',10); if(S.health<35)add('rest',8); if(S.money<20)add('parttime',8);
  if(S.kidsList&&S.kidsList.length)add('family',4);
  if(!['army','prison'].includes(st)){add('shop',1);add('hobby',2);add('concert',1);if(S.pet)add('pet',4)}
  if(hasT('diligent'))add('study',4);if(hasT('lazy')){add('rest',5);add('game',4)}if(hasT('extro'))add('hangout',4);if(hasT('shy')){add('game',3);add('rest',2)}if(hasT('adventurous')){add('travel',3);add('exercise',2)}if(hasT('careful'))add('parttime',2);
  add('amuse',2);add('pool',2);if(S.year-2000>=19){add('club',1);if(!S.partner){add('hunting',1);add('blind',2)}}if(st==='univ'&&!S.partner)add('gwating',3);
  if(['middle','high'].includes(st)){add('study',3)} if(st==='hunt')add('jobprep',6); 
  if(['dropM','dropH','gap'].includes(st)){add('parttime',3)}
  const tot=opts.reduce((s,o)=>s+o[1],0);let r=Math.random()*tot;
  for(const[a,w]of opts){if((r-=w)<=0)return a}
  return 'rest';
}

