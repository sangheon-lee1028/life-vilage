/* ===== 반려동물 이벤트 (S.pet 이 있을 때만) — 장면은 74-scenes-shop-hobby-pet.js ===== */
const petOK=s=>s.pet&&civ(s);
EVENTS.push(
ES('petplay',3,s=>petOK(s)&&s.pet.bond>=40,s=>`집에 돌아오자 ${s.pet.name}${batch(s.pet.name)?'이':'가'} 달려 나와 반겨 주었다. 하루의 피로가 싹 풀렸다. (행복 +5)`,{happy:5}),
ES('petplay',2,s=>petOK(s)&&s.pet.bond>=60,s=>`${eun(s.pet.name)} 내 곁에서 곤히 잠들었다. 가만히 바라보다 괜히 뭉클해졌다. (행복 +4, 멘탈 +2)`,{happy:4,mental:2}),
ES('petplay',2,s=>petOK(s)&&s.mental<=45&&s.pet.bond>=50,s=>`마음이 가라앉은 날, ${s.pet.name}${batch(s.pet.name)?'이':'가'} 말없이 곁을 지켜 주었다. 조금 눈물이 났다. (멘탈 +6, 행복 +2)`,{mental:6,happy:2}),
ES('petplay',2,s=>petOK(s),s=>`${s.pet.name}${batch(s.pet.name)?'이':'가'} 신발을 물어뜯어 놓았다. 화가 났지만 눈을 마주치니 웃음이 났다. (멘탈 -1, -5만원)`,{mental:-1,money:-5}),
ES('petwalk',3,s=>petOK(s)&&s.pet.type==='dog',s=>`산책길에서 다른 강아지 주인과 인사를 나눴다. ${s.pet.name}끼리 신나게 뛰어놀았다. (인맥 +3, 행복 +3)`,{social:3,happy:3}),
ES('petwalk',2,s=>petOK(s)&&s.pet.type==='dog'&&!s.partner&&ag(s)>=18,s=>`공원에서 ${s.pet.name} 덕분에 말을 걸어온 사람과 한참 이야기했다. (인맥 +4, 행복 +3)`,{social:4,happy:3}),
ES('pethospital',2,s=>petOK(s)&&!s.pet.sick&&s.pet.bond>=0,s=>`${s.pet.name}${batch(s.pet.name)?'이':'가'} 밥을 잘 안 먹고 기운이 없다. 걱정이다. 병원에 데려가야겠다. (멘탈 -3)`,{mental:-3},s=>{s.pet.sick=true}),
ES('pethospital',3,s=>petOK(s)&&s.pet.sick,s=>`${s.pet.name}${batch(s.pet.name)?'이':'가'} 계속 아파 보인다. 서둘러 병원에 가야 한다. (멘탈 -3, 유대 -4)`,{mental:-3},s=>{s.pet.bond=Math.max(0,s.pet.bond-4)}),
ES('petplay',3,s=>petOK(s)&&s.pet.bond<=20,s=>`요즘 ${s.pet.name}${batch(s.pet.name)?'이':'가'} 나를 보고도 시큰둥하다. 같이 있는 시간이 부족했나 보다. (멘탈 -2)`,{mental:-2}),
ES('petplay',2,s=>petOK(s)&&s.pet.type==='hamster',s=>`한밤중에 ${s.pet.name}의 쳇바퀴 소리가 들렸다. 시끄러운데 귀엽다. (행복 +3)`,{happy:3}),
ES('petplay',2,s=>petOK(s)&&s.pet.type==='cat',s=>`${s.pet.name}${batch(s.pet.name)?'이':'가'} 키보드 위에 누워 버렸다. 과제는 못 했지만 괜찮다. (행복 +4, 학업 -1)`,{happy:4,grade:-1})
);
for(let i=EVENTS.length-1;i>=0;i--)if(EVENTS[i].w===0)EVENTS.splice(i,1);
