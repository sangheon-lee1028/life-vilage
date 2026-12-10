/* ===== 쇼핑 · 취미생활 · 반려동물 장면 (09-shop-hobby-pet.js, 14-events-pet.js 가 사용) ===== */
/* 반려동물 도트: x,y = 발 위치. type 은 dog/cat/hamster. */
function petSprite(x,y,t,type,dir=1,pose='stand'){
  type=type||(S.pet&&S.pet.type)||'dog';const ci=(S.pet?S.pet.color:0)||0;
  const bob=pose==='sleep'?0:Math.round(Math.sin(t*6)*1);cx.save();cx.translate(Math.round(x),Math.round(y));cx.scale(dir,1);
  if(type==='dog'){const c=[['#c8884a','#8a5a2b'],['#f2f2f2','#cccccc'],['#3a3a3a','#222222']][ci];
    R(-5,-8+bob,11,5,c[0]);R(-4,-3,2,3,c[1]);R(2,-3,2,3,c[1]);R(4,-12+bob,6,6,c[0]);R(4,-14+bob,2,3,c[1]);R(8,-14+bob,2,3,c[1]);R(8,-9+bob,3,2,c[1]);R(9,-11+bob,1,1,'#222');R(10,-9+bob,1,1,'#222');
    R(-8,-10+bob+Math.round(Math.sin(t*12)*2),3,2,c[1]);if(pose==='walk'||Math.sin(t*6)>.6)R(9,-7+bob,2,2,'#e87a8a')}
  else if(type==='cat'){const c=[['#e8a860','#b87830'],['#8a8a8a','#5a5a5a'],['#f6f0e8','#d8d0c0']][ci];
    R(-4,-7+bob,9,5,c[0]);R(-3,-3,2,3,c[1]);R(1,-3,2,3,c[1]);R(3,-11+bob,6,5,c[0]);R(3,-13+bob,2,3,c[1]);R(7,-13+bob,2,3,c[1]);R(5,-9+bob,1,1,'#222');R(8,-9+bob,1,1,'#222');R(6,-7+bob,2,1,'#e87a8a');
    R(-8,-12+bob+Math.round(Math.sin(t*3)*2),2,6,c[0]);R(-7,-13+bob+Math.round(Math.sin(t*3)*2),2,2,c[1])}
  else{const c=[['#e8c890','#fff0d0'],['#c8a070','#f6e8d0'],['#f6f0e8','#ffffff']][ci];
    R(-3,-5+bob,7,4,c[0]);R(-2,-1,2,1,c[1]);R(2,-1,2,1,c[1]);R(2,-8+bob,4,4,c[0]);R(2,-9+bob,2,2,c[1]);R(4,-9+bob,2,2,c[1]);R(5,-7+bob,1,1,'#222');R(6,-6+bob,1,1,'#e87a8a')}
  cx.restore();
}
const bag=(x,y,c)=>{R(x,y,9,11,c);R(x+2,y-3,5,3,c);R(x+2,y-3,5,1,'#fff6')};
const cart=(x,y,t)=>{R(x,y,18,2,'#777');R(x+1,y-10,16,10,'#cfd6e0');R(x+1,y-10,16,1,'#777');R(x+2,y+3,3,3,'#333');R(x+13,y+3,3,3,'#333')};

/* ---------- 쇼핑 ---------- */
SC.shopmall=t=>{R(0,0,W,70,'#f6f0f8');R(0,70,W,38,'#d8d0e0');R(0,6,W,8,'#e06aa8');R(8,8,60,4,'#fff');
  for(let i=0;i<3;i++){R(10+i*60,22,50,44,'#e8e0f0');R(10+i*60,22,50,3,'#a89ac0');for(let j=0;j<5;j++){R(14+i*60+j*9,28,3,24,['#e24a4a','#4a8ae2','#ffe066','#6cc08b','#a378d8'][(i+j)%5]);R(13+i*60+j*9,26,5,3,'#aaa')}R(16+i*60,56,36,6,'#fff')}
  char(76,104,{pose:'stand',t,mood:1});bag(86,88,'#e06aa8');bag(94,90,'#4a8ae2');char(140,104,{pose:'walk',dir:-1,t:t*.6,l:FR[1]});char(24,106,{pose:'stand',t:t+.4,l:FR[0]});if(Math.sin(t*3)>0)star(78,64);R(120,76,8,26,'#ccc');R(118,74,12,4,'#ddd')};
SC.secondhand=t=>{R(0,0,W,70,'#e8f0ec');R(0,70,W,38,'#b8c0a8');R(14,12,60,34,'#fff');R(18,16,52,20,'#9fd3f2');R(24,22,12,10,'#2a2a2e');R(40,20,24,3,'#888');R(40,26,16,3,'#888');R(78,24,40,22,'#f2c94c');R(84,28,28,3,'#333');R(84,34,20,3,'#333');
  for(let i=0;i<4;i++){R(20+i*40,66,30,14,['#e8d090','#c9a070','#d8d8e0','#9fd3f2'][i]);R(22+i*40,60,10,8,['#e24a4a','#4a8ae2','#6cc08b','#a378d8'][i])}
  char(70,104,{pose:'stand',t,mood:1});char(120,104,{pose:'stand',dir:-1,t:t+.5,l:FR[1]});R(88,84,10,8,'#c9a070');R(110,88,8,4,'#e0b24a');if(Math.sin(t*4)>0){R(96,74,6,6,'#ffe066');R(98,75,2,4,'#a67c00')}};
SC.fangoods=t=>{R(0,0,W,108,'#2a1a4a');for(let i=0;i<5;i++){const c=['#e24a4a','#ffe066','#4a8ae2','#6cc08b','#e06aa8'][i];cx.globalAlpha=.25;R(14+i*36,0,14,70,c);cx.globalAlpha=1}
  R(0,74,W,34,'#3a2a5a');R(30,14,132,46,'#101028');R(34,18,124,38,'#7a4aa8');R(70,24,52,26,'#ffd0e8');R(80,28,8,14,'#6a4a3a');R(100,28,8,14,'#6a4a3a');
  for(let i=0;i<5;i++){R(36+i*26,60,18,6,'#ff7ab8');R(40+i*26,56,2,6,'#ffe066')}
  char(60,104,{pose:'cheer',t:t*1.4,mood:1});R(54,84,2,12,'#ffe066');char(130,104,{pose:'cheer',dir:-1,t:t*1.4+.5,l:FR[0]});for(let i=0;i<5;i++)heart(30+i*30,60-((t*10+i*7)%28),'#ff9ab0')};
SC.online=t=>{R(0,0,W,108,'#161826');R(0,76,W,32,'#2a2c3a');R(14,10,50,30,'#0e1020');R(30,14,100,50,'#2a2a2e');R(33,17,94,44,'#f6f8f2');R(33,17,94,6,'#e24a4a');
  for(let i=0;i<4;i++){R(38+i*22,28,18,16,['#e06aa8','#4a8ae2','#ffe066','#6cc08b'][i]);R(38+i*22,46,18,2,'#888')}R(100,52,24,6,Math.sin(t*4)>0?'#ffb02e':'#e24a4a');
  R(150,70,26,22,'#c9a070');R(150,70,26,4,'#a8804a');R(158,76,10,2,'#fff');R(140,82,22,18,'#d8b880');R(140,82,22,3,'#b89860');
  char(80,100,{pose:'type',t,mood:1});cx.globalAlpha=.18;R(30,50,100,40,'#9fd3f2');cx.globalAlpha=1;zee(120,34)};

/* ---------- 취미생활 ---------- */
SC.hobbyart=t=>{R(0,0,W,70,'#fbf0e0');R(0,70,W,38,'#b8946a');R(14,10,44,34,'#8a6a3e');R(17,13,38,28,'#bfe6f8');R(130,14,40,50,'#fff');R(133,18,34,28,'#9fd3f2');R(140,24,10,12,'#e24a4a');R(152,30,8,10,'#ffe066');
  R(76,50,46,38,'#e8dcc8');R(76,50,46,3,'#8a6a3e');R(82,56,34,24,'#fff');R(88,62,10,10,'#e24a4a');R(100,60,12,8,'#4a8ae2');R(96,72,16,4,'#6cc08b');R(120,86,2,16,'#8a6a3e');R(70,86,2,16,'#8a6a3e');
  char(60,102,{pose:'stand',t:t*.6,mood:1});R(70,80,12,2,'#8a5a2b');R(74,76,4,5,'#e24a4a');for(let i=0;i<3;i++)R(40+i*8,86,5,4,['#e24a4a','#ffe066','#4a8ae2'][i]);if(Math.sin(t*3)>0)star(112,46)};
SC.hobbymusic=t=>{R(0,0,W,70,'#e8e0f0');R(0,70,W,38,'#a89070');R(14,10,50,34,'#6a5a8a');R(18,14,42,26,'#8a7aaa');R(130,14,44,30,'#2a2a2e');R(134,18,36,22,'#444');for(let i=0;i<5;i++)R(138+i*6,22,2,14,'#e0b24a');
  char(90,100,{pose:'sit',t:t*.6,mood:1});R(96,82,30,5,'#c9884a');R(122,78,10,13,'#c9884a');R(124,80,6,9,'#6a4220');R(100,84,22,1,'#fff');for(let i=0;i<4;i++){const y=60-((t*14+i*8)%36);R(96+i*10,y,3,5,'#6a4a8a');R(98+i*10,y-4,1,5,'#6a4a8a');}for(let i=0;i<3;i++)star(50+i*30,56-(i%2)*6,'#ffe066')};
SC.hobbyphoto=t=>{R(0,0,W,52,'#a8dcf8');sun(150,8,14,t);for(let i=0;i<3;i++)R(10+i*44,22,34,40,['#b8a090','#a09080','#c0aa98'][i]);R(0,52,W,56,'#8a8a92');R(0,52,W,4,'#aaa');for(let i=0;i<4;i++){R(18+i*40,32,6,8,'#ffe9a0');R(18+i*40,46,6,8,'#ffe9a0')}
  R(60,86,60,2,'#999');char(96,102,{pose:'stand',t,mood:1});R(88,80,12,8,'#222');R(90,82,8,4,'#6cf');R(86,78,4,3,'#555');if(Math.sin(t*5)>.5){cx.globalAlpha=.6;R(0,0,W,108,'#fff');cx.globalAlpha=1}for(let i=0;i<4;i++)R(30+i*40,60,2,2,'#fff')};
SC.hobbycook=t=>{R(0,0,W,70,'#fbe6d0');R(0,70,W,38,'#c9a070');R(14,12,44,34,'#cfe6f5');R(100,16,70,36,'#e8e4dc');R(104,20,28,12,'#9aa0a8');R(138,20,28,12,'#9aa0a8');for(let i=0;i<2;i++)steam(112+i*34,18,t,3);
  R(30,76,132,5,'#a8784a');R(36,81,4,16,'#7a5a3a');R(150,81,4,16,'#7a5a3a');R(66,64,20,12,'#fff');R(68,60,16,4,'#e24a4a');R(100,66,22,10,'#e8d090');R(104,62,14,4,'#c98a5a');R(130,70,10,6,'#ffe066');
  char(92,98,{pose:'stand',t:t*.8,mood:1,l:{me:true,shirt:'#fff',pants:'#2d3148'}});R(86,70,12,4,'#fff');for(let i=0;i<3;i++)R(60+i*34,60-((t*6+i*3)%6),2,2,'rgba(255,255,255,.7)');if(Math.sin(t*3)>0)heart(120,50,'#ff9ab0')};
SC.hobbywrite=t=>{R(0,0,W,70,'#f4ecd8');R(0,70,W,38,'#8a7050');R(14,10,50,36,'#6a4a2a');for(let i=0;i<8;i++)R(18+i*5,14,3,28,['#c55','#5a8de0','#e0b24a','#6cc08b','#a378d8'][i%5]);R(130,12,44,34,'#2a2a2e');R(134,16,36,26,'#e8f0f4');
  R(40,76,112,5,'#8a5a2b');R(46,81,4,16,'#6f4720');R(142,81,4,16,'#6f4720');R(80,66,30,10,'#fff');for(let i=0;i<3;i++)R(84,68+i*3,Math.round(18+Math.sin(t*2+i)*4),1,'#555');R(118,66,4,10,'#e24a4a');R(124,62,6,14,'#c9a070');
  char(76,98,{pose:'sit',t:t*.6,mood:1});R(112,52,2,12,'#ffe066');cx.globalAlpha=.25;R(100,40,40,36,'#ffe9a0');cx.globalAlpha=1;zee(96,46,'#9ab')};

/* ---------- 반려동물 ---------- */
SC.petadopt=t=>{R(0,0,W,70,'#f6f0e0');R(0,70,W,38,'#c9b890');R(20,8,70,12,'#6cc08b');R(26,11,58,6,'#fff');
  for(let i=0;i<3;i++){const x=14+i*60;R(x,28,50,40,'#8a8f98');R(x+2,30,46,36,'#e8e4dc');for(let j=0;j<6;j++)R(x+4+j*8,30,1,36,'#777');petSprite(x+25,64,t+i,['dog','cat','hamster'][i],1)}
  char(40,106,{pose:'stand',t,mood:1});char(150,106,{pose:'stand',dir:-1,t:t+.5,l:{hair:'#2b2b2b',shirt:'#e8ecf4',pants:'#6a8ab8',skin:'#f3c9a0',long:false}});heart(80,66-((t*10)%12),'#ff9ab0');if(Math.sin(t*3)>0)star(60,24)};
SC.petwalk=t=>{R(0,0,W,50,'#a8dcf8');sun(160,8,14,t);for(let i=0;i<2;i++)R(((i*90+t*5)%240)-30,12+i*10,34,8,'#fff');tri(40,58,28,'#5a9a5a');R(0,52,W,56,'#7cc27c');R(0,86,W,12,'#d9c08c');
  for(let i=0;i<4;i++){const x=16+i*50;R(x+8,32,6,26,'#7a4e2b');R(x-4,14,30,22,'#3f8f4a')}
  const x=((t*18)%230)-20;char(x,98,{pose:'walk',t,mood:1});R(x+7,86,16,1,'#e24a4a');petSprite(x+26,98,t,S.pet?S.pet.type:'dog',1,'walk');for(let i=0;i<3;i++)R(((i*61+t*10)%W),20+(i*17)%30,1,1,'#fff')};
SC.petplay=t=>{R(0,0,W,72,'#fbe9d8');R(0,72,W,36,'#c9a070');R(14,12,44,34,'#8a6a3e');R(17,15,38,28,'#ffe9a0');R(130,34,40,36,'#6a8ab8');R(130,30,40,8,'#8aaad8');
  R(56,92,80,10,'#e8a0a0');R(60,94,72,6,'#f4c0c0');char(70,100,{pose:'sit',t,mood:1});const bx=96+Math.sin(t*3)*18;R(bx-3,86,6,6,'#e24a4a');R(bx-3,86,6,2,'#fff');petSprite(bx+12,100,t*1.5,S.pet?S.pet.type:'dog',Math.cos(t*3)>0?1:-1);heart(80,70-((t*12)%16),'#ff9ab0');heart(88,66-((t*12+5)%16),'#e85a7a')};
SC.pethospital=t=>{R(0,0,W,70,'#f0f6fa');R(0,70,W,38,'#c8d8e0');R(14,10,50,30,'#dfe8ee');R(18,14,42,6,'#6cc08b');R(130,14,40,36,'#fff');R(146,18,8,20,'#e24a4a');R(138,26,24,6,'#e24a4a');
  R(60,62,70,22,'#e8f0f4');R(60,84,70,4,'#aab4bc');petSprite(96,62,t,S.pet?S.pet.type:'dog',1,'sit');R(84,56,18,3,'#fff');R(100,44,2,18,'#8a929a');R(96,42,10,5,'#cfe6f5');
  char(40,104,{pose:'stand',t,mood:-1});char(150,104,{pose:'stand',dir:-1,t:t+.4,l:{hair:'#2b2b2b',shirt:'#fff',pants:'#e8f0f8',skin:'#f3c9a0',long:false}});sweat(48,78,t);exclaim(26,60)};

Object.assign(SNAME,{shopmall:'🛍️ 쇼핑몰',secondhand:'♻️ 중고거래',fangoods:'💖 굿즈 쇼핑',online:'📦 온라인 쇼핑',hobbyart:'🎨 그림',hobbymusic:'🎸 악기 연습',hobbyphoto:'📷 사진',hobbycook:'🍳 요리·베이킹',hobbywrite:'✍️ 글쓰기',petadopt:'🐾 입양',petwalk:'🦮 산책',petplay:'🐾 반려동물과 함께',pethospital:'🏥 동물병원'});
