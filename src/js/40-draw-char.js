/* ===== 장면(도트 애니메이션) ===== */
const cv=document.getElementById('scene'),cx=cv.getContext('2d');cv.width=384;cv.height=216;cx.scale(2,2);   /* 내부 해상도는 2배(384x216), 좌표는 그대로 192x108 → 인물은 0.5칸 단위로 더 정교하게 그릴 수 있다 */
const W=192,H=108;
const R=(x,y,w,h,c)=>{cx.fillStyle=c;const x0=Math.round(x*2)/2,y0=Math.round(y*2)/2,x1=Math.round((x+w)*2)/2,y1=Math.round((y+h)*2)/2;cx.fillRect(x0,y0,Math.max(.5,x1-x0),Math.max(.5,y1-y0))};
const V={act:null,start:0,until:0,fx:null,fxUntil:0,cap:''};
const hsh=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
function playScene(a){V.act=a;V.start=performance.now();V.until=V.start+SCENE_MS}
function look(){
  const L=look0(),j=S&&S.stage==='job'&&S.job;
  if(j&&j.tier==='수행')return {...L,hair:L.skin,shirt:'#8a8a7a',pants:'#8a8a7a',long:false,tie:false};
  if(j&&j.tier==='종교')return j.title==='교주'?{...L,shirt:'#f2f2f2',pants:'#f2f2f2',tie:false}:{...L,shirt:'#1e1e24',pants:'#1e1e24',tie:false};
  return L;
}
function look0(){
  const h=hsh(S.full),st=S.stage;let shirt,pants,tie=false;
  if(st==='middle'||st==='high'){shirt='#f2f2f2';pants='#26325a';
    if(st==='high'&&S.hsType==='tech'){shirt='#2a5fa8';pants='#333'}
    else if(st==='high'&&S.hsType==='sports'){shirt='#d33';pants='#222'}
    else if(st==='high'&&S.hsType==='special'){shirt='#fff';pants='#5a2a2a'}}
  else if(st==='army'){shirt='#4f5f3a';pants='#3f4d2e'}
  else if(st==='job'){shirt='#d8dce6';pants='#2d3148';tie=true}
  else{shirt=['#e06a6a','#5a8de0','#e0b24a','#6cc08b','#a378d8'][h%5];pants='#3a4256'}
  return{hair:['#2b1d14','#3b2a1e','#151517','#5a3a22'][h%4],shirt,pants,tie,skin:'#f3c9a0',long:!S.male};
}
const FR=[{hair:'#6a3d1e',shirt:'#e0b24a',pants:'#3a4256',skin:'#f3c9a0',long:false},{hair:'#151517',shirt:'#6cc08b',pants:'#2b3a5a',skin:'#e8b88c',long:true},{hair:'#8a5a2b',shirt:'#e06a6a',pants:'#3a3a3a',skin:'#f6d2b0',long:false}];
function charClassic(x,y,o={}){
  if(o.l&&hasT('shy')&&FR.includes(o.l))return; /* 소심한 성격: 주위에 친구가 없다 */
  const t=o.t||0,p=o.pose||'stand',d=o.dir||1;let L=o.l||look();
  if(L.me){const B=look();L={...L,hair:B.hair,skin:B.skin,long:B.long}} /* me:true = 주인공의 옷만 바꾼 모습 */
  const dep=!o.l&&o.mood===undefined&&(S.dep>0||S.crisis>0||S.mental<=22);
  const m=dep?-2:(o.mood!==undefined?o.mood:(S.happy>=55?1:S.happy>=30?0:-1));
  let bob=0,lA=0;
  if(p==='walk'||p==='run'){const s=Math.sin(t*(p==='run'?14:8));lA=Math.round(s*(p==='run'?3:2));bob=Math.abs(s)>.75?-1:0}
  else if(p==='stand')bob=Math.sin(t*3)>.7?-1:0;
  else if(p==='cheer')bob=Math.sin(t*10)>0?-2:0;
  cx.save();cx.translate(Math.round(x),Math.round(y));cx.scale(d,1);
  if(p==='sleep')cx.rotate(-Math.PI/2);
  const sit=p==='sit'||p==='type'||p==='sad';
  if(sit){R(-3,-6,8,3,L.pants);R(3,-3,3,3,L.pants);R(3,-1,4,1,'#222')}
  else if(p==='kick'){const k=Math.max(0,Math.round(Math.sin(t*7)*5));R(-3,-6,3,6,L.pants);R(-3,-1,3,1,'#222');R(1,-7,4+k,3,L.pants);R(5+k,-8,2,3,'#222')}
  else{R(-3+lA,-6,3,6,L.pants);R(1-lA,-6,3,6,L.pants);R(-3+lA,-1,3,1,'#222');R(1-lA,-1,3,1,'#222')}
  const by=bob+(p==='sad'?3:0);
  R(-4,-14+by,8,8,L.shirt);if(L.tie)R(0,-14+by,1,5,'#b33');
  if(p==='cheer'){R(-6,-20+by,2,7,L.shirt);R(4,-20+by,2,7,L.shirt)}
  else if(p==='type'){const w=Math.sin(t*14)>0?0:1;R(3,-12+by,6,2,L.shirt);R(9,-12+by+w,2,2,L.skin)}
  else if(p==='sad'){R(-6,-12+by,2,6,L.shirt);R(4,-12+by,2,6,L.shirt)}
  else{R(-6,-13+by+Math.round(lA/2),2,7,L.shirt);R(4,-13+by-Math.round(lA/2),2,7,L.shirt)}
  R(-4,-22+by,8,8,L.skin);
  R(-4,-23+by,8,3,L.hair);R(-4,-22+by,1,3,L.hair);
  if(L.long){R(-5,-23+by,10,3,L.hair);R(-5,-22+by,2,11,L.hair);R(3,-22+by,2,11,L.hair)}
  if(S.stage==='army'&&!o.l)R(-5,-25+by,10,3,'#3d4a2c');
  const bl=(t%4)<.12;
  if(m===-2){
    R(-3,-19+by,3,1,'#222');R(1,-19+by,3,1,'#222');
    R(-3,-18+by,3,1,'#6a5a7a');R(1,-18+by,3,1,'#6a5a7a');
    R(-3,-21+by,2,1,'#333');R(-1,-20+by,1,1,'#333');R(2,-21+by,1,1,'#333');R(1,-20+by,1,1,'#333');
    R(-2,-17+by+Math.round((t*3)%3),1,2,'#7cf');
    R(-1,-14+by,3,1,'#744');R(-2,-13+by,1,1,'#744');R(2,-13+by,1,1,'#744');
  }else{
  R(-2,-19+by,1,bl?1:2,'#222');R(1,-19+by,1,bl?1:2,'#222');
  }
  if(m===-2){}
  else if(m>0){R(-1,-16+by,3,1,'#c55');R(-2,-17+by,1,1,'#c55');R(2,-17+by,1,1,'#c55')}
  else if(m<0){R(-1,-15+by,3,1,'#744');R(-2,-14+by,1,1,'#744');R(2,-14+by,1,1,'#744')}
  else R(-1,-15+by,3,1,'#744');
  cx.restore();
  companions(x,y,o,p,t);
}
/* 연인·배우자·아이 동행 (기본·HD 캐릭터 공통) */
function companions(x,y,o,p,t){
  /* 같은 장면(PSC)에서 주인공이 그려질 때마다 옆에 함께 그린다 */
  if(PSC&&!o.noPartner&&(!o.l||o.l.me)&&p!=='sleep'){
    PSC=false;const px=x+(x>150?-15:p==='type'?22:15);
    char(px,y,{pose:p==='run'?'walk':p==='type'?'sit':p,t:t+.45,dir:o.dir||1,mood:o.mood,l:partnerLook(),noPartner:true});
    /* 아이가 있으면 가족이 함께: 아기는 유모차(밖)·바닥(안), 큰 아이는 부부 사이에서 걷는다 */
    if(S.married&&S.kidsList&&S.kidsList.length){
      const ks=S.kidsList,baby=ks.find(k=>S.year-k.born<=1),older=ks.find(k=>S.year-k.born>=2),sg=px>=x?1:-1;
      if(baby){if(PSCOUT)strollerAt(px+sg*14,y,t,baby);else kidSprite(px+sg*11,y,t,baby,'sit')}
      if(older)kidSprite(x+sg*8,y,t+.3,older,'wave');
    }
    PSC=true;
  }
}
let PSC=false,PSCOUT=false;
/* 유모차: x,y = 유모차 가운데 바닥. 손잡이는 배우자 쪽 */
function strollerAt(x,y,t,k){
  const bob=Math.round(Math.sin(t*6)*.5);
  R(x-7,y-5+bob,14,2,'#6a7a98');R(x-7,y-10+bob,12,5,'#e8a0b8');R(x-7,y-13+bob,8,4,'#f4c0d0');R(x-3,y-11+bob,4,3,'#f6d2b0');R(x-2,y-10+bob,1,1,'#222');
  R(x+5,y-14+bob,2,10,'#555');R(x+5,y-14+bob,4,2,'#555');R(x-6,y-3,3,3,'#222');R(x+3,y-3,3,3,'#222');R(x-5,y-2,1,1,'#aaa');R(x+4,y-2,1,1,'#aaa');
}
function partnerLook(){const sch=['middle','high'].includes(S.stage);return {...PL,long:S.male,...(sch?{shirt:'#f2f2f2',pants:'#26325a'}:S.married?{shirt:'#7ac0a8'}:{})}}
const heart=(x,y,c='#e85a7a')=>{R(x,y,2,2,c);R(x+3,y,2,2,c);R(x-1,y+1,7,2,c);R(x,y+3,5,1,c);R(x+1,y+4,3,1,c);R(x+2,y+5,1,1,c)};
const star=(x,y,c='#ffe066')=>{R(x,y-2,1,5,c);R(x-2,y,5,1,c)};
const zee=(x,y,c='#fff')=>{R(x,y,5,1,c);R(x+3,y+1,1,1,c);R(x+2,y+2,1,1,c);R(x+1,y+3,1,1,c);R(x,y+4,5,1,c)};
const tri=(mx,by,h,c)=>{for(let r=0;r<h;r+=2)R(mx-r*1.3,by-h+r,r*2.6,2,c)};
const win=(x,y,c='#9fd3f2')=>{R(x,y,38,30,'#8a6a3e');R(x+2,y+2,34,26,c);R(x+18,y+2,2,26,'#8a6a3e');R(x+2,y+14,34,2,'#8a6a3e')};
const FLOOR=(c='#b98a5c')=>{R(0,70,W,38,c);R(0,70,W,2,'#8d6540')};
function desk(item,t){
  R(70,70,2,16,'#555');R(70,70,12,2,'#555');R(84,80,52,3,'#8a5a2b');R(86,83,3,13,'#6f4720');R(130,83,3,13,'#6f4720');
  if(item==='book'){R(96,77,14,3,'#fff');R(103,77,1,3,'#999');R(118,64,2,16,'#777');R(114,62,10,3,'#f0c040')}
  if(item==='laptop'){R(96,79,20,1,'#aaa');R(100,68,12,11,'#555');R(101,69,10,9,'#7bd');R(120,77,8,3,'#fff')}
  if(item==='pc'){R(96,62,22,16,'#111');R(98,64,18,12,['#4af','#f4a','#4f8','#fa4'][Math.floor(t*6)%4]);R(104,78,6,2,'#222');R(92,79,16,1,'#444')}
}
function homeBg(t){
  const f=S.family;
  if(f==='rich'){
    R(0,0,W,70,'#f1e6d0');R(0,60,W,3,'#caa75a');R(0,70,W,38,'#8a5a3a');for(let i=0;i<8;i++)R(i*28,70,2,38,'#7a4c2e');
    R(14,10,46,36,'#caa75a');R(16,12,42,32,'#8ec9ee');R(16,30,42,14,'#5a7a9a');
    for(let i=0;i<7;i++)R(18+i*6,28-((i*5)%10),4,16+((i*5)%10),'#3a4a66');
    R(37,12,2,32,'#caa75a');R(8,6,8,44,'#a33a4a');R(58,6,8,44,'#a33a4a');
    R(95,0,2,10,'#caa75a');R(88,10,16,3,'#ffe9a0');R(90,13,2,3,'#ffe9a0');R(100,13,2,3,'#ffe9a0');
    R(60,92,76,10,'#a33a4a');R(62,94,72,6,'#caa75a');
    R(108,14,22,16,'#caa75a');R(110,16,18,12,'#7aa8c8');R(114,20,8,6,'#e8c46a');
  }else if(f==='poor'){
    R(0,0,W,70,'#cdbf9d');for(let i=0;i<6;i++)R(i*34+4,0,2,70,'#c2b38e');
    R(146,0,24,16,'#b8a97f');R(152,16,10,8,'#b8a97f');R(40,0,1,12,'#8a7a5a');R(41,12,1,9,'#8a7a5a');R(38,21,3,1,'#8a7a5a');R(100,40,14,14,'#c0b186');
    R(0,70,W,38,'#9a7a56');for(let i=0;i<6;i++)R(0,76+i*6,W,1,'#7d6044');R(30,92,40,4,'#86684a');
    R(16,16,32,26,'#7a6a4a');R(18,18,28,22,'#a8c0cf');R(31,18,2,22,'#7a6a4a');R(18,28,28,2,'#7a6a4a');R(22,20,1,8,'#fff');R(23,28,1,4,'#fff');
    R(95,0,1,12,'#555');R(93,12,5,5,Math.sin(t*9)>.9?'#bba':'#ffe9a0');
  }else{
    R(0,0,W,70,'#efe3cc');FLOOR();win(16,14);R(22,20,6,3,'#fff');R(64,18,12,16,'#e8c46a');R(66,20,8,12,'#c76a6a');
  }
}
