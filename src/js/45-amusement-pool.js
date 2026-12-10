/* ====== 놀이공원 ====== */
function ferris(cx0,cy0,r,t,lit){
  const n=10;
  for(let k=0;k<n;k++){const a=k*Math.PI*2/n+t*.35;for(let q=3;q<=r;q+=3)R(cx0+Math.cos(a)*q,cy0+Math.sin(a)*q,2,2,'#c8ccd6')}
  for(let k=0;k<30;k++){const a=k*Math.PI*2/30;R(cx0+Math.cos(a)*r,cy0+Math.sin(a)*r,2,2,lit?(Math.sin(t*4+k)>0?'#ffe066':'#ff6aa0'):'#c8ccd6')}
  for(let k=0;k<n;k++){const a=k*Math.PI*2/n+t*.35,gx=cx0+Math.cos(a)*r,gy=cy0+Math.sin(a)*r;R(gx-3,gy,7,6,['#e44','#fc4','#4af','#4c8','#e060a0'][k%5]);R(gx-3,gy,7,1,'#fff')}
  R(cx0-1,cy0,3,r+16,'#8a8f9a');R(cx0-Math.round(r*.6),cy0+r+14,Math.round(r*1.2),2,'#8a8f9a');
}
SC.amuse=t=>{
  if(!S.lv){
    R(0,0,W,60,'#8fd0f5');R(0,36,W,24,'#bfe6fa');for(let i=0;i<3;i++)R((i*80+t*5)%W,12+i*10,26,5,'#fff');
    R(0,60,W,48,'#e8dcc0');for(let i=0;i<10;i++)R(i*20,66+(i%2)*4,18,1,'#d4c8a8');R(0,58,W,6,'#4a9a4a');
    for(let x=0;x<92;x+=2){const y=48-Math.round(Math.abs(Math.sin(x/16))*22);R(x,y,2,3,'#d33');if(x%8===0)R(x,y+3,1,58-y,'#8a8f9a')}
    const cxp=(t*34)%92,cyp=48-Math.round(Math.abs(Math.sin(cxp/16))*22);
    R(cxp-2,cyp-5,9,5,'#fc4');R(cxp-1,cyp-8,2,3,'#f3c9a0');R(cxp+3,cyp-8,2,3,'#f3c9a0');R(cxp+6,cyp-8,2,3,'#f3c9a0');
    ferris(138,36,28,t,false);
    R(8,66,44,4,'#e24a6a');R(12,62,36,4,'#fff');R(24,54,12,8,'#fc4');R(28,50,4,4,'#e44');
    for(let i=0;i<5;i++){R(12+i*8,70,1,16,'#ddd');R(10+i*8,74+Math.round(Math.sin(t*3+i*1.3)*3),7,6,i%2?'#fff':'#f0c0d0')}R(8,86,44,3,'#8a6a4a');
    for(let k=0;k<5;k++){const bx=96+k*8+Math.round(Math.sin(t+k)*2),by=64-((k*7+t*6)%10);R(bx,by,6,7,['#e44','#fc4','#4af','#4c8','#e060a0'][k%5]);R(bx+3,by+7,1,12,'#ddd')}
    R(164,78,22,12,'#f0a0c0');R(160,70,30,6,'#fff');for(let i=0;i<6;i++)R(160+i*5,70,3,6,'#e44');R(168,86,14,3,'#8a6a4a');
    char(84,102,{pose:'walk',t});char(116,104,{pose:'walk',t:t+.7,l:FR[0]});char(54,104,{pose:'walk',t:t+1.2,l:FR[1]});
    R(90,84,1,16,'#ddd');R(86,80,8,9,'#e44');
  }else{
    R(0,0,W,108,'#140d2e');R(0,0,W,50,'#1c1244');
    for(let i=0;i<34;i++)R((i*43)%W,(i*17)%44,1,1,Math.sin(t*2+i)>0?'#fff':'#889');
    for(let k=0;k<3;k++){const ph=(t*.7+k*.33)%1,fx=[40,100,160][k],fy=[26,18,32][k];if(ph<.8){const rr=ph*30;cx.globalAlpha=Math.max(0,1-ph);for(let a=0;a<14;a++)R(fx+Math.cos(a*Math.PI/7)*rr,fy+Math.sin(a*Math.PI/7)*rr,2,2,['#ffe066','#ff6aa0','#6af'][k]);cx.globalAlpha=1}}
    ferris(150,52,30,t,true);
    for(let x=0;x<70;x+=2){const y=62-Math.round(Math.abs(Math.sin(x/14))*18);R(x,y,2,3,Math.sin(t*5+x)>0?'#ffe066':'#ff6aa0')}
    R(0,84,W,24,'#2a2448');
    const fx=((t*18)%260)-60;R(fx,70,56,16,'#e0306a');R(fx+4,62,48,8,'#fc4');for(let i=0;i<8;i++)R(fx+2+i*7,84,3,3,Math.sin(t*6+i)>0?'#ffe066':'#6af');R(fx+20,48,16,14,'#fff');R(fx+24,52,8,8,'#f3c9a0');R(fx+22,44,12,5,'#e44');
    char(70,104,{pose:'cheer',t});char(100,106,{pose:'cheer',t:t+.5,l:FR[0]});char(126,104,{pose:'stand',t,l:FR[1]});
  }
};
/* ====== 수영장 ====== */
SC.pool=t=>{
  const sw=wear({shirt:'#ff7a5a',pants:'#3a8ad8'});
  if(!S.lv){
    R(0,0,W,52,'#8fd0f5');R(0,30,W,22,'#bfe6fa');R(160,8,14,14,'#ffe066');
    R(150,24,14,50,'#e44');R(146,20,22,5,'#fc4');for(let i=0;i<8;i++)R(164,28+i*6,6,2,'#ddd');R(168,28,2,48,'#ddd');
    for(let i=0;i<64;i++){const x=150-i*1.1,y=30+i*.75+Math.sin(i/6)*3;R(x,y,7,4,i%8<4?'#4af':'#ffd34d')}
    const s=(t*.45)%1,px=150-s*70,py=30+s*48+Math.sin(s*64/6)*3;R(px+1,py-5,5,6,'#e060a0');R(px+2,py-9,4,4,'#f3c9a0');
    R(0,72,W,36,'#38b8e8');R(0,72,W,3,'#e8f4f8');for(let j=0;j<4;j++)for(let i=0;i<14;i++)R(((i*18+j*7-t*14)%W+W)%W,80+j*7,9,1,'#bfe8f8');
    for(let k=0;k<6;k++)R(80+Math.round(Math.sin(t*6+k)*8),72-((t*20+k*4)%10),2,3,'#fff');
    R(20,50,3,24,'#fff');R(34,50,3,24,'#fff');R(16,46,24,4,'#fff');R(14,28,28,4,'#e44');R(26,32,2,14,'#ddd');
    char(28,46,{pose:'sit',t,l:{hair:'#2b1d14',shirt:'#e44',pants:'#fff',skin:'#f3c9a0',long:false}});
    for(let k=0;k<4;k++){const x=(k*52+t*10)%W,y=86+(k%2)*8;R(x,y,14,7,['#e44','#fc4','#4c8','#e060a0'][k]);R(x+4,y+2,6,3,'#38b8e8')}
    char(110,98,{pose:'cheer',t,l:sw});cx.globalAlpha=.55;R(98,86,26,22,'#38b8e8');cx.globalAlpha=1;R(104,86,14,6,'#fc4');R(107,88,8,2,'#38b8e8');
  }else{
    R(0,0,W,46,'#8fd0f5');R(0,28,W,18,'#bfe6fa');
    for(const px of [14,168]){R(px,26,3,36,'#7a5a2a');R(px-12,22,14,4,'#2f8f3a');R(px+3,22,14,4,'#2f8f3a');R(px-8,18,18,4,'#3fa04a');R(px-2,14,10,4,'#3fa04a')}
    R(66,30,48,5,'#e24a6a');R(70,35,2,22,'#8a6a4a');R(108,35,2,22,'#8a6a4a');R(72,48,34,8,'#e8d0a8');
    R(0,56,W,52,'#2aa8e0');
    for(let j=0;j<7;j++){const y=60+j*7;for(let x=0;x<W;x+=4)R(x,y+Math.round(Math.sin((x+t*40)/9+j)*2),4,2,j%2?'#7acaf0':'#bfe8f8')}
    for(let k=0;k<3;k++){const x=(k*70+t*16)%W;R(x,90,22,9,'#fc4');R(x+6,92,10,4,'#2aa8e0')}
    char(96,98,{pose:'stand',t,l:sw});cx.globalAlpha=.55;R(84,86,26,22,'#2aa8e0');cx.globalAlpha=1;R(88,86,18,8,'#e44');R(92,88,10,4,'#2aa8e0');
    R(0,100,W,8,'#e8dcc0');R(150,84,2,16,'#ddd');R(140,80,22,5,'#e44');R(146,80,10,5,'#fff');
    for(let k=0;k<12;k++)R(((k*17+t*22)%W),50+((k*9+t*30)%40),2,2,'#fff');
  }
};
