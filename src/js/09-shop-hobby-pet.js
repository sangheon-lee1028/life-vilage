/* ===== 쇼핑 · 취미생활 · 반려동물 (행동 3개 + 세부 선택 + 반려동물 상태) =====
 * 장면: 74-scenes-shop-hobby-pet.js / 반려동물 이벤트: 14-events-pet.js */
Object.assign(ACT,{
 shop:{n:'쇼핑',i:'🛍️',fx:{happy:4,social:1,money:-15}},
 hobby:{n:'취미',i:'🎨',fx:{happy:3,mental:4,spec:1,money:-5}},
 pet:{n:'반려동물',i:'🐶',fx:{happy:5,mental:3,money:-5}}
});
Object.assign(SAY_OK,{
 shop:['지름신이 왔다…','통장은 잠시 잊자.','장바구니에 담아둔 거 사야지!'],
 hobby:['오랜만에 취미 좀 해볼까.','손이 근질근질했어.','나만의 시간이 필요해.'],
 pet:['동물 친구라… 좋은데?','같이 있으면 마음이 편하겠다.','보고 싶었어!']
});
Object.assign(SAY_NO,{
 shop:['돈 아껴야 해.','살 것도 없는데 뭘.'],
 hobby:['취미는 무슨, 바빠.','딱히 하고 싶은 게 없어.'],
 pet:['책임질 자신이 없어…','동물은 아직 좀 그래.']
});
Object.assign(NARR,{
 shop:n=>pick([`${ga(n)} 쇼핑몰을 한참 돌아다녔다.`,`${eun(n)} 장바구니에 담아 둔 물건을 결제했다.`]),
 hobby:n=>pick([`${ga(n)} 오랜만에 취미에 몰두했다.`,`${eun(n)} 좋아하는 일에 시간 가는 줄 몰랐다.`]),
 pet:n=>S.pet?`${ga(n)} ${S.pet.name}와(과) 시간을 보냈다.`:`${ga(n)} 동물 친구를 만나러 갔다.`
});
/* 말 명령 인식 (date 앞에 끼워 넣는다: '산책' 같은 단어가 운동으로 먼저 잡히지 않게) */
KEY.splice(KEY.findIndex(k=>k[0]==='date'),0,
 ['pet',/강아지|고양이|햄스터|반려|애완|펫|입양|멍멍|냥이|댕댕/],
 ['shop',/쇼핑|옷\s*(사|구경)|지름|중고거래|굿즈|직구|장바구니|선물\s*(사|골)/],
 ['hobby',/취미|그림\s*(그|연습)|악기|기타\s*(쳐|치|연습)|사진\s*(찍|촬영)|요리|베이킹|글쓰기|뜨개|캘리/]);

/* ---------- 쇼핑 ---------- */
const regret=(n)=>{if(Math.random()<.28){addLog('사고 나서 곰곰이 생각해 보니 충동구매였다… (멘탈 -1)','');applyFx({mental:-1})}else if(Math.random()<.2){addLog('득템이다! 생각보다 싸게 샀다. (+5만원 절약, 행복 +2)','');applyFx({happy:2,money:5})}};
DETAIL.shop={title:'🛍️ 무엇을 살까요?',opts:()=>[
 {id:'clothes',label:'👕 옷·패션',desc:'행복 +, 인맥 + · 돈 -20',kw:/옷|패션|코디/,sc:'shopmall',fx:{happy:2,social:2,money:-20},after:regret,text:n=>`${ga(n)} 쇼핑몰에서 옷을 몇 벌 골라 입어 보고 결제했다.`},
 {id:'shoes',label:'👟 운동화·신발',desc:'행복 + · 돈 -15',kw:/운동화|신발|스니커즈/,sc:'shopmall',fx:{happy:2,money:-15},after:regret,text:n=>`${ga(n)} 갖고 싶던 운동화를 드디어 샀다. 상자만 봐도 흐뭇하다.`},
 {id:'used',label:'♻️ 중고거래',desc:'알뜰하게, 돈 +-',kw:/중고|당근|나눔/,sc:'secondhand',fx:{happy:1,social:1,money:5},text:n=>`${ga(n)} 중고거래로 안 쓰는 물건을 팔고 필요한 물건을 싸게 샀다.`},
 {id:'goods',label:'💖 덕질 굿즈',desc:'행복 ++ · 돈 -30',kw:/굿즈|덕질|앨범|응원봉|포토카드/,sc:'fangoods',fx:{happy:5,mental:1,money:-30},text:n=>`${ga(n)} 좋아하는 가수의 굿즈를 줄을 서서 샀다. 방 한쪽이 성지가 됐다.`},
 {id:'online',label:'📦 온라인·직구',desc:'택배 기다리는 설렘',kw:/온라인|직구|택배|배송/,sc:'online',fx:{happy:3,money:-20},after:regret,text:n=>`${ga(n)} 밤새 장바구니를 채우고 결제 버튼을 눌렀다. 택배가 기다려진다.`},
 {id:'gift',label:'🎁 선물 고르기',desc:'마음 전하기 · 돈 -20',kw:/선물/,sc:'shopmall',fx:{happy:2,social:2,money:-20},after:s=>{if(s.partner){addLog('연인이 선물을 받고 환하게 웃었다. (행복 +4)','');applyFx({happy:4})}else if(s.kidsList&&s.kidsList.length){s.kidsList.forEach(k=>k.bond=cl((k.bond||40)+4));addLog('아이가 선물을 보고 깡충깡충 뛰었다. (유대 +4)','')}},text:n=>`${ga(n)} 소중한 사람에게 줄 선물을 한참 고민하며 골랐다.`}]};
/* ---------- 취미생활 ---------- */
const HOBBY_NAME={art:'그림',music:'악기',photo:'사진',cook:'요리',write:'글쓰기'};
const hobbyUp=id=>s=>{
  s.hob=s.hob||{};s.hob[id]=(s.hob[id]||0)+1;
  if(s.hob[id]===4){const m={art:'작은 전시회에 그림을 걸게 됐다',music:'친구들 앞에서 첫 연주회를 열었다',photo:'찍은 사진이 공모전에서 입선했다',cook:'만든 요리가 가족과 친구들 사이에서 인기가 폭발했다',write:'쓴 글이 어느 공모전에서 입상했다'}[id];
    addLog(`🌟 꾸준히 ${HOBBY_NAME[id]}을(를) 한 끝에 ${m}! (행복 +6, 스펙 +3)`,'big');applyFx({happy:6,spec:3});s.hist.push(`${s.year} 취미 ${HOBBY_NAME[id]}로 작은 성취`)}
};
DETAIL.hobby={title:'🎨 어떤 취미를 할까요?',opts:()=>[
 {id:'art',label:'🎨 그림',desc:'멘탈 +, 스펙 +',kw:/그림|드로잉|일러스트/,sc:'hobbyart',fx:{mental:3,spec:1},after:hobbyUp('art'),text:n=>`${ga(n)} 스케치북에 하고 싶은 장면을 그렸다. 시간 가는 줄 몰랐다.`},
 {id:'music',label:'🎸 악기',desc:'행복 +, 인맥 +',kw:/악기|기타|피아노|드럼|밴드/,sc:'hobbymusic',fx:{happy:2,social:1,spec:1},after:hobbyUp('music'),text:n=>`${ga(n)} 기타 코드를 연습하며 좋아하는 노래를 쳐 봤다.`},
 {id:'photo',label:'📷 사진',desc:'행복 +, 멘탈 +',kw:/사진|카메라|촬영/,sc:'hobbyphoto',fx:{happy:3,mental:2},after:hobbyUp('photo'),text:n=>`${ga(n)} 카메라를 들고 골목을 걸으며 마음에 드는 장면을 찍었다.`},
 {id:'cook',label:'🍳 요리·베이킹',desc:'행복 +, 체력 +',kw:/요리|베이킹|쿠키|빵/,sc:'hobbycook',fx:{happy:3,health:1,money:-5},after:hobbyUp('cook'),text:n=>`${ga(n)} 레시피를 보며 요리를 만들었다. 모양은 별로지만 맛은 괜찮다.`},
 {id:'write',label:'✍️ 글쓰기·독서',desc:'학업 +, 멘탈 +',kw:/글쓰기|일기|독서|소설/,sc:'hobbywrite',fx:{grade:1,mental:3},after:hobbyUp('write'),text:n=>`${ga(n)} 노트에 떠오르는 생각을 길게 적어 내려갔다.`}]};

/* ---------- 반려동물 ---------- */
const PET={dog:{n:'강아지',ico:'🐶',names:['초코','보리','콩이','두부','구름','몽이'],cost:6},cat:{n:'고양이',ico:'🐱',names:['나비','치즈','모찌','루나','냐옹이','별이'],cost:5},hamster:{n:'햄스터',ico:'🐹',names:['햄토리','쫑이','밤톨','도토리'],cost:2}};
const petAdopt=type=>s=>{
  const P=PET[type];s.pet={type,name:pick(P.names),since:s.year,bond:45,sick:false,color:ri(0,2)};
  s.hist.push(`${s.year} ${P.n} ${s.pet.name}${batch(s.pet.name)?'을':'를'} 가족으로 맞았다`);
  addLog(`🐾 ${s.pet.name}${batch(s.pet.name)?'이':'가'} 새 가족이 되었다! 책임감이 생긴다. (매 계절 돌봄비가 들어요)`,'big');
  if(minorNow()){addLog('부모님을 간절하게 설득해서 허락을 받았다. (멘탈 -1)','');applyFx({mental:-1})}else applyFx({money:-30});
};
const petBond=(d,fx,sc,text,extra)=>({fx,sc,after:s=>{if(s.pet){s.pet.bond=cl(s.pet.bond+d)}if(extra)extra(s)},text});
DETAIL.pet={title:'🐾 반려동물',opts:()=>{
  const p=S.pet;
  if(!p)return ['dog','cat','hamster'].map(t=>({id:'adopt_'+t,label:`${PET[t].ico} ${PET[t].n} 입양`,desc:t==='dog'?'산책이 필요해요 · 유대가 깊어져요':t==='cat'?'독립적이고 포근해요':'작고 손이 덜 가요',
    kw:t==='dog'?/강아지|멍멍|댕댕|반려견|개를|개\s*키/:t==='cat'?/고양이|냥이|반려묘|캣/:/햄스터/,sc:'petadopt',fx:{happy:6,mental:3},after:petAdopt(t),text:n=>`${ga(n)} 동물 보호소와 펫숍을 둘러보다 마음 가는 ${PET[t].n}${batch(PET[t].n)?'과':'와'} 눈이 마주쳤다.`}));
  const nm=p.name,t=p.type,L=[];
  if(t==='dog')L.push({id:'walk',label:'🦮 산책',desc:'체력 +, 멘탈 +',kw:/산책/,...petBond(10,{health:2,mental:2,happy:2},'petwalk',n=>`${ga(n)} ${nm}와(과) 공원을 한 바퀴 돌았다. 꼬리가 프로펠러처럼 돌았다.`)});
  L.push({id:'play',label:t==='cat'?'🧶 장난감 놀이':'🎾 놀아주기',desc:'행복 +',kw:/놀아|놀이|장난감/,...petBond(10,{happy:4,mental:2},'petplay',n=>`${ga(n)} ${nm}와(과) 한참 놀아 주었다. 지친 하루가 풀렸다.`)});
  if(t!=='hamster')L.push({id:'cuddle',label:'🤗 쓰다듬기',desc:'멘탈 ++',kw:/쓰다듬|안아/,...petBond(8,{mental:3,happy:2},'petplay',n=>`${ga(n)} ${nm}${batch(nm)?'을':'를'} 무릎에 올려놓고 쓰다듬었다. 심장 소리가 포근하다.`)});
  else L.push({id:'clean',label:'🧹 집 청소',desc:'깔끔하게',kw:/청소/,...petBond(6,{happy:1},'petplay',n=>`${ga(n)} ${nm}의 집을 청소하고 새 톱밥을 깔아 주었다.`)});
  L.push({id:'treat',label:'🍖 간식',desc:'돈 -5',kw:/간식|먹이/,...petBond(6,{happy:2,money:-5},'petplay',n=>`${ga(n)} ${nm}에게 좋아하는 간식을 주었다. 눈이 반짝인다.`)});
  L.push({id:'vet',label:'🏥 병원·미용',desc:p.sick?'지금 아파 보여요!':'건강검진 · 돈 -20',kw:/병원|미용|검진/,...petBond(8,{money:-20,mental:1},'pethospital',n=>`${ga(n)} ${nm}${batch(nm)?'을':'를'} 동물병원에 데려갔다.`,s=>{if(s.pet.sick){s.pet.sick=false;addLog(`${s.pet.name}${batch(s.pet.name)?'이':'가'} 금세 기운을 되찾았다. 안도의 한숨이 나왔다. (멘탈 +3)`,'');applyFx({mental:3})}})});
  return L}};
/* tick 에서 호출: 매 계절 돌봄비·유대 변화. 돌보지 않으면 서운해한다. */
function petUpkeep(a){
  const p=S.pet;if(!p)return;
  const away=['army','prison'].includes(S.stage);
  if(!away){if(a!=='pet')p.bond=Math.max(0,p.bond-2);applyFx({money:-PET[p.type].cost})}else p.bond=Math.max(0,p.bond-1);
  if(p.bond>=55&&S.mental<100)S.mental=cl(S.mental+1);
  if(p.bond<=10&&!away)applyFx({mental:-1});
}
