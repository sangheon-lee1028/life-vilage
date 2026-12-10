/* ===== 외모: 태어날 때마다 머리 모양·머리색·눈·피부·얼굴이 다르다 ===== */
const LOOK_SKIN=[{n:'뽀얀 피부',c:0xffe9dc},{n:'밝은 피부',c:0xffdcc0},{n:'보통 피부',c:0xf6cfa8},{n:'건강한 피부',c:0xeab88f},{n:'그을린 피부',c:0xd9a878},{n:'짙은 피부',c:0xb98458}];
const LOOK_HAIR=[{n:'검은',c:0x15151a,w:40},{n:'짙은 갈색',c:0x2b1d14,w:32},{n:'갈색',c:0x5a3a22,w:20},{n:'남색',c:0x2c3856,w:8}];   // 태어날 때는 자연색만. 다른 색은 미용실 염색으로
const LOOK_STYLE_M=[{id:'short',n:'단정한 짧은 머리'},{id:'buzz',n:'스포츠 머리'},{id:'swept',n:'올린 머리'},{id:'curly',n:'곱슬머리'},{id:'longm',n:'긴 머리'},{id:'twoblock',n:'투블럭'},{id:'regent',n:'리젠트'},{id:'sidepart',n:'가르마펌'},{id:'pomade',n:'올백 포마드'},{id:'mohawk',n:'모히칸'},{id:'afro',n:'아프로 펌'},{id:'dread',n:'레게 머리'},{id:'manbun',n:'묶음 머리'},{id:'crew',n:'크루 컷'}];
const LOOK_STYLE_F=[{id:'long',n:'긴 생머리'},{id:'bob',n:'단발'},{id:'ponytail',n:'포니테일'},{id:'twin',n:'양갈래'},{id:'shortf',n:'숏컷'},{id:'bun',n:'똥머리'},{id:'curlyf',n:'웨이브 머리'},{id:'layered',n:'레이어드 컷'},{id:'hippie',n:'히피 펌'},{id:'braid',n:'땋은 머리'},{id:'sidepony',n:'사이드 포니'},{id:'halfup',n:'하프업'},{id:'bangsbob',n:'앞머리 단발'},{id:'pixie',n:'픽시 컷'},{id:'twinbun',n:'양쪽 똥머리'},{id:'bobperm',n:'단발 펌'}];
const LOOK_EYE=[{n:'짙은 갈색',c:0x2a2140},{n:'갈색',c:0x5a3a22},{n:'헤이즐빛',c:0x8a6a2a},{n:'회청색',c:0x5a7a9a},{n:'초록빛',c:0x3a7a5a}];
const LOOK_SHAPE=[{id:'round',n:'동글동글한 눈'},{id:'narrow',n:'가늘고 긴 눈'},{id:'big',n:'커다란 눈'},{id:'sleepy',n:'졸려 보이는 눈'}];
function wpick(a){const t=a.reduce((s,x)=>s+(x.w||1),0);let r=Math.random()*t;for(const x of a){if((r-=(x.w||1))<=0)return x}return a[0]}
function randomLook(male){
  const sk=pick(LOOK_SKIN),hc=wpick(LOOK_HAIR),st=pick(male?LOOK_STYLE_M:LOOK_STYLE_F),ey=wpick(LOOK_EYE.map((e,i)=>({...e,w:[40,30,12,8,5][i]}))),sh=pick(LOOK_SHAPE);
  const glasses=Math.random()<.28,freckles=Math.random()<.14,brow=pick(['thin','normal','thick']);
  const face=+(0.94+Math.random()*.14).toFixed(2),tall=+(0.95+Math.random()*.1).toFixed(2);
  const gr=Math.random(),grade=gr<.22?'A':gr<.78?'B':'C';   // 외모 등급: 22% 잘생김·예쁨 / 56% 평범 / 22% 못생김
  const P=a=>a[Math.floor(Math.random()*a.length)];
  const traits={faceShape:P(['oval','oval','round','long','square','heart']),noseShape:P(['normal','normal','normal','button','long','wide','pointed']),mouthShape:P(['normal','normal','normal','wide','small','smile','pout','neutral']),eyeTilt:P(['flat','flat','flat','up','down']),eyeGap:P(['normal','normal','normal','wide','close']),browShape:P(['straight','arched','angry','soft','straight']),ears:P(['normal','normal','normal','normal','big','small']),mole:Math.random()<.12?P(['l','r']):null};
  return {...traits,grade,skin:sk.c,skinN:sk.n,hair:hc.c,hairN:hc.n,style:st.id,styleN:st.n,eye:ey.c,eyeN:ey.n,eyeShape:sh.id,eyeShapeN:sh.n,glasses,freckles,brow,face,tall,frame:pick([0x2a2a30,0xcc4a4a,0x2a5fa8,0xe8b04a,0xf4f0e8])};
}
const gradeName=(g,male)=>g==='S'?(male?'조각 같은 미남':'인형 같은 미녀'):g==='A'?(male?'잘생김':'예쁨'):g==='C'?'못생김':'평범';
const bodyName=(t,male)=>({obese:'초고도비만',fat:'비만',normal:'보통',fit:male?'몸좋음':'마름',elite:male?'몸 엄청 좋음':'몸매 엄청 좋음'}[t]||'보통');   // 체형 이름 (운동 점수 0~20 / 20~40 / 40~60 / 60~80 / 80~100)
const gradeIco=g=>g==='S'?'💎':g==='A'?'✨':g==='C'?'😅':'🙂';
const LB=()=>{const L=(typeof S!=='undefined'&&S&&S.look)||{};return ({S:.2,A:.12,B:0,C:-.1}[L.grade||'B'])+(L.body==='fit'?.06:L.body==='fat'?-.06:0)};   // 외모가 연애 성공 확률에 주는 보너스
const lookText=L=>L?`${L.grade?gradeIco(L.grade)+' 외모 '+gradeName(L.grade,typeof S!=='undefined'&&S&&S.male)+' · ':''}${L.hairN} ${L.styleN} · ${L.eyeN} ${L.eyeShapeN} · ${L.skinN}${L.glasses?' · 안경':''}${L.freckles?' · 주근깨':''}${(L.tier||L.body)?' · 체형 '+bodyName(L.tier||L.body,typeof S!=='undefined'&&S&&S.male):''}`:'';
