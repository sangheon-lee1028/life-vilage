/* ===== 어두운 길 장면 (24-dark-paths.js): 분위기만, 직접 묘사 없음 ===== */
SC.gamble=t=>{R(0,0,W,108,'#14081e');R(0,76,W,32,'#2a1230');for(let i=0;i<5;i++){const c=['#e24a4a','#ffe066','#4a8ae2','#6cc08b','#e06aa8'][i];cx.globalAlpha=.25+Math.sin(t*5+i)*.1;R(10+i*36,0,16,60,c);cx.globalAlpha=1}
  for(let i=0;i<3;i++){const x=24+i*52;R(x,34,40,40,'#3a3a4a');R(x+2,36,36,22,'#e8e4f0');for(let j=0;j<3;j++){R(x+5+j*11,40,9,14,'#fff');R(x+7+j*11,43,5,8,['#e24a4a','#ffe066','#4a8ae2','#6cc08b'][Math.floor(t*6+i+j)%4])}R(x+4,62,32,8,'#6a2a2a')}
  char(60,100,{pose:'sit',t,mood:-1});R(70,92,10,6,'#ffe066');R(82,94,8,4,'#ffe066');if(Math.sin(t*4)>0)R(94,50,10,10,'#e24a4a');cx.globalAlpha=.3;R(0,0,W,108,'#08040e');cx.globalAlpha=1};
SC.affair=t=>{R(0,0,W,108,'#1a1428');R(0,78,W,30,'#2a2238');R(14,18,60,40,'#2a3050');R(18,22,52,32,'#3a4570');R(100,14,70,36,'#2a2a3a');R(104,18,62,28,'#14141e');
  char(50,100,{pose:'stand',t,mood:-1});char(70,102,{pose:'stand',dir:-1,t:t+.5,l:{hair:'#5a3a22',shirt:'#8a3a5a',pants:'#2d3148',skin:'#f6d2b0',long:!S.male}});
  R(120,56,16,24,'#222');R(122,58,12,16,Math.sin(t*3)>0?'#9fd3f2':'#e0f4ff');heart(126,62,'#e85a7a');R(150,60,12,10,'#e24a4a');R(154,62,4,5,'#fff');cx.globalAlpha=.3;R(0,0,W,108,'#0a0814');cx.globalAlpha=1};
SC.scamcall=t=>{R(0,0,W,108,'#0e1218');R(0,76,W,32,'#1a2028');for(let i=0;i<4;i++){const x=10+i*44;R(x,30,36,26,'#101820');R(x+2,32,32,20,Math.sin(t*2+i)>0?'#2a6a4a':'#1a4a6a');for(let j=0;j<4;j++)R(x+4,35+j*4,Math.round(14+Math.sin(i+j)*8),1,'#9fe')}
  R(20,70,150,6,'#3a3a44');for(let i=0;i<3;i++){const x=34+i*46;R(x,62,10,8,'#222');R(x+2,60,6,3,'#444')}
  char(60,98,{pose:'type',t:t*1.5,mood:-1,l:{...look(),shirt:'#222',pants:'#222'}});for(let i=0;i<2;i++)char(106+i*34,98,{pose:'type',t:t+i,l:{hair:'#111',shirt:'#222',pants:'#222',skin:'#c8a080',long:false},dir:-1});cx.globalAlpha=.35;R(0,0,W,108,'#050810');cx.globalAlpha=1};
SC.hermit=t=>{R(0,0,W,108,'#0c0c14');R(0,76,W,32,'#181820');R(14,12,50,40,'#1a1a28');R(14,12,24,40,'#2a2a3a');R(38,12,26,40,'#222232');R(110,40,60,30,'#10101a');R(114,44,52,22,Math.sin(t*2)>0?'#2a4a6a':'#1a3a5a');
  R(100,70,80,4,'#2a2a34');for(let i=0;i<3;i++)R(30+i*30,82+(i%2)*4,16,10,'#3a3a4a');R(150,82,14,8,'#c9a070');char(130,96,{pose:'sit',t:t*.3,mood:-1});cx.globalAlpha=.2;R(100,40,80,50,'#6aa8ff');cx.globalAlpha=1;R(20,70,40,3,'#444');zee(160,36,'#789')};
SC.runaway=t=>{R(0,0,W,108,'#0c1020');for(let i=0;i<24;i++)R((i*41)%190,(i*17)%40,1,1,Math.sin(t*2+i)>0?'#9ab':'#567');R(0,70,W,38,'#242a38');R(30,40,130,34,'#3a4256');R(34,44,122,26,'#1a2030');R(60,14,70,14,'#222');R(64,17,62,8,Math.sin(t*3)>0?'#ffe066':'#e24a4a');
  R(56,78,70,5,'#4a4a56');R(60,83,3,14,'#33333c');R(120,83,3,14,'#33333c');char(80,100,{pose:'sad',t,mood:-1});R(92,88,10,12,'#3f4d8a');R(94,86,6,3,'#2a3466');cx.globalAlpha=.25;R(40,50,110,40,'#ffe9a0');cx.globalAlpha=1;rain(t,24)};
Object.assign(SNAME,{gamble:'🎰 불 켜진 간판 아래',affair:'💔 숨긴 마음',scamcall:'📞 어두운 사무실',hermit:'🕳️ 닫힌 방',runaway:'🚪 막막한 밤'});
