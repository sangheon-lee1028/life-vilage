/* ====== 성인의 밤 · 소개팅 · 과팅 · 연인의 바람 ====== */
SC.club=t=>{
  R(0,0,W,108,'#100820');R(0,0,W,30,'#1a0c34');
  for(let i=0;i<6;i++){const a=Math.sin(t*1.5+i)*.8;cx.globalAlpha=.35;for(let k=0;k<50;k+=2)R(96+Math.round(Math.sin(a)*k*1.2)+(i-3)*18,10+k,2,2,['#ff3a9a','#3af','#7f4','#fc3','#a5f','#f55'][i]);cx.globalAlpha=1}
  R(94,2,2,10,'#888');R(88,12,14,14,'#cfd8e8');for(let i=0;i<6;i++)for(let j=0;j<6;j++)R(89+i*2,13+j*2,1,1,Math.sin(t*4+i*2+j)>0?'#fff':'#8aa');
  R(120,38,56,22,'#2a2a44');R(124,32,48,8,'#3a3a60');R(130,26,10,10,'#333');R(160,26,10,10,'#333');R(134,28,2,6,'#f4a');R(164,28,2,6,'#4af');
  char(148,58,{pose:'cheer',t:t*1.4,l:{hair:'#151517',shirt:'#222',pants:'#222',skin:'#f3c9a0',long:false}});
  R(4,40,16,44,'#1a1a28');R(6,46,12,12,'#333');R(8,62,8,8,'#333');
  R(0,76,W,32,'#1a1230');for(let i=0;i<10;i++)for(let j=0;j<3;j++)R(i*20,78+j*10,18,8,Math.sin(t*3+i+j*2)>.2?['#f4a','#4af','#7f4','#fc3'][(i+j)%4]:'#2a2048');
  char(40,100,{pose:'cheer',t:t*1.2,l:FR[1]});char(66,102,{pose:'cheer',t:t*1.2+.4,l:FR[0]});char(122,102,{pose:'cheer',t:t*1.2+.8,l:FR[2]});char(96,104,{pose:'cheer',t:t*1.3+.2});
  if(Math.floor(t*3)%7===0){cx.globalAlpha=.22;R(0,0,W,108,'#fff');cx.globalAlpha=1}
};
SC.hunting=t=>{
  R(0,0,W,108,'#1a1630');R(0,46,W,62,'#2a2440');
  R(0,0,W,40,'#e8731a');for(let i=0;i<W;i+=12)R(i,0,6,40,'#f08a30');R(0,38,W,3,'#a84a0a');
  for(let i=0;i<24;i++)R(i*8,42+Math.round(Math.sin(i)*2),3,3,Math.sin(t*3+i)>0?'#ffe066':'#ff9a30');R(0,43,W,1,'#333');
  R(20,50,60,16,'#fff7e0');R(30,52,40,3,'#c33');R(30,58,26,2,'#8a5a2b');
  for(const tx of [20,112]){R(tx,82,56,3,'#d8d8e0');R(tx+4,85,3,14,'#9a9aa6');R(tx+49,85,3,14,'#9a9aa6');for(let k=0;k<3;k++){R(tx+8+k*14,74,4,8,'#3a8a4a');R(tx+9+k*14,71,2,4,'#3a8a4a')}R(tx+22,78,12,4,'#e8a040')}
  char(28,102,{pose:'sit',t,l:FR[1]});char(60,102,{pose:'sit',dir:-1,t:t+.4,l:FR[0]});char(120,102,{pose:'sit',t:t+.2,l:FR[2]});char(156,102,{pose:'sit',dir:-1,t:t+.7,l:FR[1]});
  const px=96+Math.round(Math.sin(t*1.2)*6);char(px,106,{pose:'stand',t});R(px-4,70,16,9,'#fff');R(px+2,79,3,3,'#fff');heart(px,72,'#e85a7a');
};
SC.blind=t=>{
  R(0,0,W,70,'#f4e4cc');R(0,70,W,38,'#8a6a4a');
  R(20,10,40,30,'#7a5a3a');R(23,13,34,24,'#bfe6f8');R(38,13,2,24,'#7a5a3a');
  for(let i=0;i<3;i++){R(96+i*26,0,1,14,'#444');R(90+i*26,14,13,6,'#fff3c0')}
  R(60,78,70,3,'#c8a070');R(92,81,4,18,'#8a6a4a');R(76,72,8,6,'#fff');R(78,68,1,3,'#ddd');R(106,72,8,6,'#fff');R(108,68,1,3,'#ddd');R(94,70,4,8,'#c8e0f0');R(93,64,6,6,'#e060a0');
  char(60,102,{pose:'sit',t,mood:1});char(130,102,{pose:'sit',dir:-1,t:t+1,mood:1,l:{...PL,long:S.male}});
  for(let i=0;i<3;i++)heart(92+i*5,56-((t*10+i*9)%24),'#e85a7a');
};
SC.gwating=t=>{
  pub(t);
  for(let i=0;i<3;i++){char(44+i*24,98,{pose:'sit',dir:1,t:t+i*.3,l:i?FR[i%3]:undefined});char(122+i*24,98,{pose:'sit',dir:-1,t:t+i*.4+1,l:FR[(i+1)%3]})}
  heart(94,60-((t*8)%18),'#e85a7a');heart(104,62-((t*9+5)%18),'#ff9ab8');
  for(let i=0;i<4;i++)R(56+i*20,72,6,4,'#fff3c0');
};
SC.cheat=t=>{
  R(0,0,W,108,'#0e1226');R(0,0,W,50,'#161c3a');for(let i=0;i<22;i++)R((i*43)%W,(i*13)%40,1,1,Math.sin(t*2+i)>0?'#fff':'#779');
  for(let i=0;i<6;i++){const h=24+((i*17)%26);R(i*34,78-h,28,h,'#1a2040');for(let j=0;j<h;j+=6)R(i*34+4,78-h+j+2,3,3,Math.sin(i*3+j+Math.floor(t))>-.2?'#ffe9a0':'#1a2040')}
  R(0,80,W,28,'#22263a');R(0,80,W,2,'#3a3f5a');
  R(150,34,2,48,'#777');R(144,32,14,4,'#ffd34d');cx.globalAlpha=.2;R(130,36,44,46,'#ffe9a0');cx.globalAlpha=1;
  const px=((t*9)%110)+70;char(px,102,{pose:'walk',t,l:{...PL,long:S.male}});char(px+14,102,{pose:'walk',t:t+.5,l:{hair:'#151517',shirt:'#3a3a60',pants:'#222',skin:'#f3c9a0',long:false}});
  R(40,52,3,50,'#555');char(30,104,{pose:'sad',t,dir:1});R(36,88,5,8,'#9fe');cx.globalAlpha=.3;R(30,82,20,20,'#9fe');cx.globalAlpha=1;
};
