/* ===== 행동 정의 ===== */
const ACT={
 study:{n:'공부',i:'📚',fx:{grade:6,mental:-3,health:-1,happy:-2}},
 exercise:{n:'운동',i:'🏃',fx:{health:7,mental:3,happy:2,money:-10}},
 parttime:{n:'알바',i:'💼',fx:{money:150,health:-3,mental:-2,grade:-1}},
 rest:{n:'휴식',i:'🛌',fx:{mental:8,health:3,happy:3,grade:-2}},
 hangout:{n:'친구와 놀기',i:'🍻',fx:{social:6,happy:4,money:-30,grade:-2}},
 travel:{n:'여행',i:'✈️',fx:{happy:8,mental:5,money:-150,social:2,grade:-1}},
 date:{n:'연애',i:'💕',fx:{happy:6,social:3,money:-50,grade:-1}},
 game:{n:'게임',i:'🎮',fx:{happy:5,mental:2,grade:-4,health:-2}},
 jobprep:{n:'스펙 쌓기',i:'📝',fx:{spec:7,mental:-3,health:-1,happy:-1,money:-20}},
 
 confess:{n:'고백',i:'💘',fx:{happy:2,mental:-2}},
 marry:{n:'결혼',i:'💍',fx:{}},
 startup:{n:'창업',i:'🏪',fx:{}},
 die:{n:'끝',i:'🕯️',fx:{}},
 amuse:{n:'놀이동산',i:'🎢',fx:{happy:9,social:4,mental:3,money:-40,health:-1}},
 pool:{n:'수영장',i:'🏖️',fx:{happy:7,health:2,social:3,mental:2,money:-20}},
 
 
 family:{n:'아이와 놀기',i:'👨‍👩‍👧',fx:{happy:6,mental:3,money:-20,social:1}},
 
 
 club:{n:'클럽',i:'🪩',fx:{happy:8,social:5,health:-3,money:-40,mental:2}},
 hunting:{n:'헌팅포차',i:'🍻',fx:{happy:5,social:4,health:-2,money:-30}},
 blind:{n:'소개팅',i:'💝',fx:{happy:3,social:2,money:-20}},
 gwating:{n:'과팅',i:'🎓',fx:{happy:5,social:5,money:-15}},
 
 
};
const STAT=[['grade','📖 학업'],['health','💪 체력'],['mental','🧠 멘탈'],['social','🤝 인맥'],['happy','😊 행복'],['spec','📝 스펙']];

