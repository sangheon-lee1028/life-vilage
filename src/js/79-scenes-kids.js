/* ===== 아이와 놀기 장면 (19-kid-play.js 가 사용): 주인공 + 아이들(+배우자) ===== */
const kidsShow=(x0,y,t,pose,gap=14)=>{const ks=(S.kidsList||[]);const n=Math.max(1,Math.min(2,ks.length));for(let i=0;i<n;i++)kidSprite(x0+i*gap,y-(i%2),t+i*.4,ks[i]||null,pose||'wave')};
const spouseAt=(x,y,t,pose,dir)=>{if(S.partner&&S.married)char(x,y,{pose:pose||'stand',t:t+.5,dir:dir||-1,l:{...PL,long:S.male},mood:1})};

SC.toyplay=t=>{R(0,0,W,70,'#fbe9d8');R(0,70,W,38,'#c9a070');R(14,12,44,34,'#8a6a3e');R(17,15,38,28,'#ffe9a0');R(130,16,40,30,'#fff');R(134,20,32,3,'#e8a0b8');
  R(40,86,110,14,'#e8a0a0');R(44,88,102,10,'#f4c0c0');
  for(let i=0;i<4;i++){const c=['#e24a4a','#ffe066','#4a8ae2','#6cc08b'][i];R(100,84-i*7,12,7,c);R(102,86-i*7,3,3,'#fff')}R(120,88,16,8,'#4a8ae2');R(122,86,10,4,'#9fd3f2');R(123,95,4,4,'#222');R(131,95,4,4,'#222');R(142,82,10,12,'#e8c890');R(144,80,6,4,'#e8c890');
  char(64,100,{pose:'sit',t,mood:1});kidsShow(86,100,t,'wave');spouseAt(160,100,t,'sit');heart(76,66-((t*10)%12),'#ff9ab0');if(Math.sin(t*4)>.5)star(106,66)};
SC.storybook=t=>{R(0,0,W,72,'#f6ecd8');R(0,72,W,36,'#b88a5a');R(14,12,44,34,'#7a5a3a');R(17,15,38,28,'#ffe9a0');R(132,14,38,34,'#6a4a2a');for(let i=0;i<5;i++)R(135+i*7,18,5,26,['#c55','#5a8de0','#e0b24a','#6cc08b','#a378d8'][i]);
  R(50,62,92,30,'#c88a8a');R(50,58,92,8,'#e8a8a8');R(56,92,4,6,'#8a5a5a');R(132,92,4,6,'#8a5a5a');
  char(80,100,{pose:'sit',t,mood:1});kidsShow(100,100,t,'wave',12);R(86,78,16,10,'#fff');R(86,78,16,2,'#e24a4a');R(93,78,1,10,'#bbb');spouseAt(126,100,t,'sit');
  for(let i=0;i<3;i++){R(90+i*8,66-((t*8+i*4)%14),3,4,'#ffe066')}zee(70,60,'#cde')};
SC.ballplay=t=>{R(0,0,W,50,'#9fd7f5');sun(150,8,14,t);R(0,50,W,58,'#6bb36b');R(0,84,W,10,'#d9c08c');for(let i=0;i<4;i++){const x=16+i*50;R(x+8,32,6,22,'#7a4e2b');R(x-4,14,30,22,'#3f8f4a')}
  const bx=96+Math.sin(t*3)*22,by=92-Math.abs(Math.sin(t*6))*10;R(bx-3,by-3,6,6,'#fff');R(bx-3,by-3,6,2,'#222');
  char(60,102,{pose:'kick',t:t*1.2,mood:1});kidsShow(128,102,t,'wave',14);spouseAt(30,104,t,'cheer',1);for(let i=0;i<3;i++)heart(110+i*10,60-((t*8+i*6)%14),'#ff9ab0')};
SC.bubbles=t=>{R(0,0,W,52,'#a8dcf8');sun(160,8,14,t);for(let i=0;i<2;i++)R(((i*90+t*5)%240)-30,12+i*10,34,8,'#fff');R(0,52,W,56,'#7cc27c');R(0,86,W,12,'#d9c08c');tri(40,58,28,'#5a9a5a');
  for(let i=0;i<16;i++){const x=70+((i*37+t*14)%110),y=84-((t*16+i*11)%60);cx.globalAlpha=.7;R(x,y,4+(i%3),4+(i%3),['#e8f4ff','#ffe8f4','#e8ffe8'][i%3]);cx.globalAlpha=1}
  char(80,100,{pose:'stand',t,mood:1});R(86,86,2,5,'#e24a4a');kidsShow(108,100,t,'wave',14);spouseAt(40,100,t,'stand',1)};
SC.kidcook=t=>{R(0,0,W,70,'#fbe6d0');R(0,70,W,38,'#c9a070');R(14,12,44,34,'#cfe6f5');R(100,16,70,36,'#e8e4dc');R(104,20,28,12,'#9aa0a8');R(138,20,28,12,'#9aa0a8');steam(112,18,t,3);
  R(30,76,132,5,'#a8784a');R(36,81,4,16,'#7a5a3a');R(150,81,4,16,'#7a5a3a');for(let i=0;i<4;i++){R(60+i*18,68,12,8,'#e8c890');R(62+i*18,66,8,3,'#c98a5a')}R(120,64,14,12,'#fff');R(122,62,10,3,'#e8d090');
  char(70,98,{pose:'stand',t,mood:1,l:{me:true,shirt:'#fff',pants:'#2d3148'}});kidsShow(100,98,t,'wave',14);spouseAt(150,98,t,'stand');if(Math.sin(t*3)>0)star(86,56)};
SC.kiddraw=t=>{R(0,0,W,72,'#f6ecd8');R(0,72,W,36,'#b88a5a');R(14,12,44,34,'#7a5a3a');R(17,15,38,28,'#ffe9a0');R(130,12,42,30,'#fffdf4');R(134,16,16,12,'#e24a4a');R(154,18,14,10,'#4a8ae2');R(136,32,30,2,'#6cc08b');
  R(46,78,100,5,'#a8784a');R(52,83,4,16,'#7a5a3a');R(136,83,4,16,'#7a5a3a');R(70,66,34,12,'#fffdf4');R(76,68,8,8,'#e24a4a');R(88,70,10,6,'#ffe066');R(110,64,28,14,'#fffdf4');R(114,66,6,6,'#4a8ae2');R(124,68,10,8,'#6cc08b');for(let i=0;i<4;i++)R(146+i*4,74,3,4,['#e24a4a','#ffe066','#4a8ae2','#6cc08b'][i]);
  char(60,100,{pose:'sit',t,mood:1});kidsShow(96,100,t,'wave',14);spouseAt(150,100,t,'sit');heart(80,56-((t*8)%10),'#ff9ab0')};
Object.assign(SNAME,{toyplay:'🧸 장난감 놀이',storybook:'📖 그림책 시간',ballplay:'⚽ 공놀이',bubbles:'🫧 비눗방울',kidcook:'🍪 간식 만들기',kiddraw:'🎨 그림 그리기'});
