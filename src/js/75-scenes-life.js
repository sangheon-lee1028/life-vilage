/* ===== 상황별 인생 행동 장면: 퇴사 · 이직 면접 · 독립 (15-life-actions.js 가 사용) ===== */
SC.quitjob=t=>{SC.office(t);cx.globalAlpha=.18;R(0,0,W,108,'#ffd070');cx.globalAlpha=1;R(86,62,26,20,'#c9a070');R(86,62,26,3,'#a8804a');R(92,56,6,8,'#3f8f4a');R(96,52,6,8,'#5ab05a');R(102,60,8,6,'#fff');
  char(100,104,{pose:'walk',t:t*.7,mood:1,l:{...look(),shirt:'#e8ecf4',tie:true}});for(let i=0;i<3;i++)char(24+i*28,104,{pose:'cheer',t:t*1.2+i*.4,l:[BOSS,FR[0],FR[1]][i]});R(150,66,18,22,'#fffdf4');R(153,70,12,2,'#d33');R(153,75,10,1,'#888');confetti(t,8);if(Math.sin(t*3)>0)star(120,50)};
SC.interview=t=>{R(0,0,W,70,'#e3e8ef');R(0,70,W,38,'#8a8fa0');R(20,12,60,34,'#8ec9ee');R(130,14,40,28,'#fff');R(134,18,32,2,'#3a6ac8');R(134,24,24,2,'#d33');R(134,30,28,2,'#3a6ac8');
  R(40,66,112,8,'#6a4a2a');R(46,74,5,22,'#4a2c1a');R(142,74,5,22,'#4a2c1a');for(let i=0;i<3;i++){R(58+i*30,58,14,8,'#fff');R(60+i*30,60,10,1,'#999')}
  for(let i=0;i<3;i++)char(66+i*30,86,{pose:'stand',t:t+i*.4,l:[BOSS,{...BOSS,hair:'#8a8a8a'},{...MOMS,tie:true}][i]});
  char(96,106,{pose:'stand',t,mood:0,l:{...look(),shirt:'#2d3148',pants:'#2d3148',tie:true}});R(90,86,8,10,'#fffdf4');sweat(104,84,t);if(Math.sin(t*3)>.4)exclaim(150,52)};
SC.moveout=t=>{R(0,0,W,72,'#f4ecd8');R(0,72,W,36,'#c9b08a');R(14,10,50,38,'#8a6a3e');R(17,13,44,32,'#ffe9a0');R(110,16,60,30,'#fff');R(114,20,52,22,'#cfe6f5');
  for(let i=0;i<5;i++){const x=70+(i%3)*22,y=94-Math.floor(i/3)*16;R(x,y-12,20,12,'#c9a070');R(x,y-12,20,3,'#a8804a');R(x+8,y-8,6,2,'#fff')}R(150,84,22,12,'#c9a070');R(150,84,22,3,'#a8804a');
  R(14,66,34,24,'#6a8ab8');R(14,62,34,6,'#8aaad8');char(40,104,{pose:'cheer',t:t*1.4,mood:1});R(46,80,3,3,'#e0b24a');R(48,79,2,1,'#ffe066');if(Math.sin(t*5)>0)star(52,76,'#ffe066');
  char(136,104,{pose:'stand',t:t+.5,dir:-1,l:MOMS});char(158,104,{pose:'stand',dir:-1,t:t+.9,l:DADS});heart(144,62-((t*10)%12),'#ff9ab0')};
Object.assign(SNAME,{quitjob:'🚪 퇴사',interview:'🧑‍💼 이직 면접',moveout:'🏠 독립'});
