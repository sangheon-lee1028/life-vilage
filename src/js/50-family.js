/* ====== 가족: 아이와 함께 ====== */
function kidSprite(x,y,t,k,pose){
  const f=k&&!k.male,sk='#f6d2b0',hair=f?'#3b2a1e':'#2b1d14',sh=['#ff9ab8','#7ac0ff','#ffe066','#9be28a'][(k?k.name.length:0)%4];
  const bob=Math.round(Math.sin(t*5)*1);
  R(x-2,y-4,2,4,'#445');R(x+1,y-4,2,4,'#445');
  R(x-3,y-9+bob,7,5,sh);
  R(x-6,y-9+bob+(pose==='wave'?Math.round(Math.sin(t*8)*2)-2:0),3,2,sh);R(x+4,y-9+bob,3,2,sh);
  R(x-3,y-15+bob,7,6,sk);R(x-3,y-16+bob,7,2,hair);
  if(f){R(x-4,y-14+bob,2,4,hair);R(x+4,y-14+bob,2,4,hair)}
  R(x-1,y-12+bob,1,1,'#222');R(x+2,y-12+bob,1,1,'#222');R(x,y-10+bob,2,1,'#c55');
}
SC.family=t=>{
  R(0,0,W,72,'#f6e8d0');R(0,72,W,36,'#b88a5a');R(0,70,W,3,'#8a6a3a');
  R(20,12,40,32,'#7a5a3a');R(23,15,34,26,'#bfe6f8');R(38,15,2,26,'#7a5a3a');
  for(let i=0;i<3;i++){R(80+i*22,14,16,18,'#8a5a2b');R(82+i*22,16,12,14,['#f4c8d8','#c8e0f4','#f8e4a0'][i])}
  R(66,40,14,14,'#fff');R(72,42,1,5,'#333');R(72,46,4,1,'#333');
  R(50,90,100,14,'#e8a0a0');R(54,92,92,10,'#f4c0c0');
  R(156,64,30,22,'#6a8ab8');R(152,70,8,18,'#5a7aa8');R(160,58,22,8,'#6a8ab8');R(166,66,8,8,'#c8864a');R(168,63,4,4,'#c8864a');
  const h=Math.floor((t*1.5)%6);for(let i=0;i<h;i++)R(98,92-i*5,10,5,['#e44','#4af','#fc4','#4c8','#e060a0','#a5f'][i]);
  R(128+Math.round(Math.sin(t*2)*8),96-Math.round(Math.abs(Math.sin(t*4))*10),6,6,'#ff6a3a');
  char(80,100,{pose:'sit',t,mood:1});
  const ks=S.kidsList||[];
  if(ks.length)ks.slice(0,3).forEach((k,i)=>kidSprite(114+i*14,102-((i%2)*2),t+i,k,'wave'));else kidSprite(114,102,t,null,'wave');
  if(S.married)char(40,98,{pose:'stand',t:t+.5,l:{...PL,long:S.male}});
  heart(96,64-((t*10)%12),'#e85a7a');
};
SC.hit=t=>{
  if(S.stage==='army'){armyBully(t,true);return}
  alleyBg(t);
  const k=Math.sin(t*6),vl={hair:'#2b1d14',shirt:'#8a9ac8',pants:'#4a5a8a',skin:'#f3c9a0',long:false};
  char(40,106,{pose:'stand',t,l:FR[0]});char(22,102,{pose:'stand',t:t+.4,l:FR[2]});
  char(76,104,{pose:'type',t:0});
  char(104+Math.round(Math.max(0,k)*3),104,{pose:'sad',dir:-1,t,l:vl});R(100+Math.round(Math.max(0,k)*3),83,8,2,'#222');
  if(k>.55){star(92,86,'#fff');star(96,82,'#ffe066');R(90,76,1,5,'#fff');R(96,74,1,5,'#fff')}
  R(116,64,12,10,'#fff');R(121,66,2,5,'#d33');R(121,72,2,2,'#d33');
  cx.globalAlpha=.25;R(30,106,90,4,'#000');cx.globalAlpha=1;
};
const _office=SC.office;
SC.office=t=>{const k=S.stage==='job'?profScene():null;if(k==='guide')SC.guide(t);else if(k==='cabin')SC.cabin(t);else if(k)DEPT[k.slice(5)](t);else _office(t)};
