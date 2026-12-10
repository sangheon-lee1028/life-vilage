/* ===== 아이와 놀기: 무엇을 하며 놀까 (장난감·책·공놀이·놀이터·비눗방울·간식·그림) =====
 * 아이 나이에 맞는 것만 열린다. 놀아 준 아이와의 유대가 더 오른다. 장면은 79-scenes-kids.js */
const kidAge=k=>S.year-k.born;
const kidsFor=(a,b)=>(S.kidsList||[]).filter(k=>kidAge(k)>=a&&kidAge(k)<=b);
const wa=n=>n+(batch(n)?'과':'와');
const kidName=(a,b)=>{const ks=kidsFor(a,b);return ks.length?pick(ks).name:'아이'};
const kidLock=(a,b)=>()=>kidsFor(a,b).length?null:`${a===b?a+'살':a+'~'+b+'살'} 아이가 있어야 해요`;
const bondUp=(a,b,d)=>s=>{kidsFor(a,b).forEach(k=>k.bond=cl((k.bond||40)+d))};
DETAIL.family={title:'👨‍👩‍👧 아이와 무엇을 하며 놀까요?',opts:()=>[
 {id:'toy',label:'🧸 장난감 가지고 놀기',desc:'블록·인형·자동차 · 행복 ↑',kw:/장난감|블록|인형|레고|로봇/,sc:'toyplay',fx:{happy:3,mental:2},after:bondUp(0,6,6),lock:kidLock(0,6),text:n=>`${ga(n)} 거실 바닥에 앉아 ${wa(kidName(0,6))} 블록으로 탑을 쌓고 장난감 자동차를 굴렸다. 무너질 때마다 웃음이 터졌다.`},
 {id:'peekaboo',label:'🎵 까꿍 놀이·노래',desc:'아기와 눈 맞추기 · 멘탈 ↑',kw:/까꿍|딸랑이|자장가|동요/,sc:'toyplay',fx:{mental:3,happy:2},after:bondUp(0,1,8),lock:kidLock(0,1),text:n=>`${ga(n)} ${wa(kidName(0,1))} 까꿍 놀이를 하고 동요를 불러 주었다. 아기가 까르르 웃었다.`},
 {id:'book',label:'📖 그림책 읽어 주기',desc:'목소리 연기 · 멘탈 ↑',kw:/책|동화|그림책/,sc:'storybook',fx:{mental:3,happy:3},after:bondUp(1,10,6),lock:kidLock(1,10),text:n=>`${ga(n)} ${kidName(1,10)}에게 그림책을 읽어 주었다. 목소리를 바꿔 가며 읽었더니 "또 읽어 줘!" 소리가 나왔다.`},
 {id:'ball',label:'⚽ 공놀이·킥보드',desc:'뛰어놀기 · 체력 ↑',kw:/공놀이|축구|킥보드|자전거|뛰어/,sc:'ballplay',fx:{health:2,happy:3},after:bondUp(3,12,6),lock:kidLock(3,12),text:n=>`${ga(n)} ${wa(kidName(3,12))} 공원에서 공을 차고 킥보드를 탔다. 땀범벅이 되도록 뛰어놀았다.`},
 {id:'playground',label:'🛝 놀이터',desc:'미끄럼틀·그네 · 행복 ↑',kw:/놀이터|그네|미끄럼/,sc:'playground',fx:{happy:4,health:-1},after:bondUp(2,8,6),lock:kidLock(2,8),text:n=>`${ga(n)} ${wa(kidName(2,8))} 놀이터에서 미끄럼틀과 그네를 번갈아 탔다. 집에 가기 싫다며 떼를 썼다.`},
 {id:'bubble',label:'🫧 비눗방울·산책',desc:'가볍게 바람 쐬기',kw:/비눗방울|산책|나들이/,sc:'bubbles',fx:{mental:2,happy:3},after:bondUp(0,10,5),lock:kidLock(0,10),text:n=>`${ga(n)} ${wa(kidName(0,10))} 공원에서 비눗방울을 불며 산책했다. 반짝이는 방울을 쫓아다니는 모습이 사랑스러웠다.`},
 {id:'cook',label:'🍪 간식 같이 만들기',desc:'쿠키 반죽 · 돈 -5',kw:/간식|쿠키|요리|빵/,sc:'kidcook',fx:{happy:3,money:-5},after:bondUp(3,12,6),lock:kidLock(3,12),text:n=>`${ga(n)} ${wa(kidName(3,12))} 쿠키 반죽을 만들었다. 주방은 엉망이 됐지만 구워진 쿠키를 보고 둘 다 환호했다.`},
 {id:'draw',label:'🎨 그림 그리기·색칠',desc:'크레파스 · 멘탈 ↑',kw:/그림|색칠|크레파스|스티커/,sc:'kiddraw',fx:{mental:3,happy:2},after:bondUp(2,12,6),lock:kidLock(2,12),text:n=>`${ga(n)} ${wa(kidName(2,12))} 크레파스로 그림을 그렸다. 삐뚤빼뚤한 우리 가족 그림이 냉장고에 붙었다.`}]};
