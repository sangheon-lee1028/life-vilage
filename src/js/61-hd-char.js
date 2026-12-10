/* ===== 고화질 캐릭터 (시안) =====
 * 화면 내부 해상도를 2배로 올려서, 인물을 0.5칸 단위로 그린다: 외곽선·명암·머리카락 하이라이트·눈빛·볼터치·그림자.
 * 같은 크기·같은 위치·같은 동작이라 기존 장면은 그대로 두고 인물만 정교해진다. ✨ 버튼(또는 ?hd=0)으로 기존 모습과 비교할 수 있다. */
let HD=true;
try{const q=/[?&]hd=(\d)/.exec(location.search);if(q)HD=q[1]!=='0';else if(localStorage.getItem('hd')==='0')HD=false}catch(e){}
function hexRgb(h){h=String(h||'');if(h[0]!=='#')return null;if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];if(h.length!==7)return null;return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
/* f<0 어둡게, f>0 밝게 */
function shade(c,f){const r=hexRgb(c);if(!r)return c;const m=f<0?0:255,a=Math.abs(f);return'#'+r.map(v=>Math.round(v+(m-v)*a).toString(16).padStart(2,'0')).join('')}
function char(x,y,o={}){return HD?charHD(x,y,o):charClassic(x,y,o)}
function charHD(x,y,o={}){
  if(o.l&&hasT('shy')&&FR.includes(o.l))return;
  const t=o.t||0,p=o.pose||'stand',d=o.dir||1;let L=o.l||look();
  if(L.me){const B=look();L={...L,hair:B.hair,skin:B.skin,long:B.long}}
  const dep=!o.l&&o.mood===undefined&&(S.dep>0||S.crisis>0||S.mental<=22);
  const m=dep?-2:(o.mood!==undefined?o.mood:(S.happy>=55?1:S.happy>=30?0:-1));
  let bob=0,lA=0;
  if(p==='walk'||p==='run'){const s=Math.sin(t*(p==='run'?14:8));lA=Math.round(s*(p==='run'?3:2));bob=Math.abs(s)>.75?-1:0}
  else if(p==='stand')bob=Math.sin(t*3)>.7?-.5:0;                      /* 숨쉬기: 아주 조금만 */
  else if(p==='cheer')bob=Math.sin(t*10)>0?-2:0;
  const OUT=shade(L.pants,-.55),OUTS=shade(L.shirt,-.5),OUTK=shade(L.skin,-.45),OUTH=shade(L.hair,-.5);
  const sit=p==='sit'||p==='type'||p==='sad',by=bob+(p==='sad'?3:0);
  /* 바닥 그림자 */
  if(p!=='sleep'){cx.save();cx.globalAlpha=.22;cx.fillStyle='#000';cx.beginPath();cx.ellipse(Math.round(x)+(sit?1:0),Math.round(y)+.5,sit?9:7,2,0,0,Math.PI*2);cx.fill();cx.restore()}
  cx.save();cx.translate(Math.round(x),Math.round(y));cx.scale(d,1);
  if(p==='sleep')cx.rotate(-Math.PI/2);
  /* 1) 외곽선 먼저: 각 부위를 0.5칸 넓혀 어두운 색으로 */
  const ol=(rx,ry,rw,rh,c)=>R(rx-.5,ry-.5,rw+1,rh+1,c);
  const legs=[];
  if(sit){legs.push([-3,-6,8,3],[3,-3,3,3],[3,-1,4,1.5])}
  else if(p==='kick'){const k=Math.max(0,Math.round(Math.sin(t*7)*5));legs.push([-3,-6,3,6],[1,-7,4+k,3],[5+k,-8,2,3])}
  else{legs.push([-3+lA,-6,3,6],[1-lA,-6,3,6])}
  legs.forEach(r=>ol(r[0],r[1],r[2],r[3],OUT));
  ol(-4,-14+by,8,8,OUTS);
  const arms=[];
  if(p==='cheer'){arms.push([-6,-20+by,2,7],[4,-20+by,2,7])}
  else if(p==='type'){const w=Math.sin(t*14)>0?0:1;arms.push([3,-12+by,6,2],[9,-12+by+w,2,2])}
  else if(p==='sad'){arms.push([-6,-12+by,2,6],[4,-12+by,2,6])}
  else{arms.push([-6,-13+by+Math.round(lA/2),2,7],[4,-13+by-Math.round(lA/2),2,7])}
  arms.forEach(r=>ol(r[0],r[1],r[2],r[3],OUTS));
  ol(-4,-22+by,8,8,OUTK);
  const hs=Math.sin(t*2.2)*.5;                                           /* 긴 머리 살랑임 */
  if(L.long){ol(-5,-23+by,10,3,OUTH);ol(-5,-22+by,2,11,OUTH);ol(3,-22+by+(hs>0?.5:0),2,11,OUTH)}
  else ol(-4,-23+by,8,3,OUTH);
  /* 2) 색 채우기 + 명암 */
  const fill=(r,c,sh)=>{R(r[0],r[1],r[2],r[3],c);if(sh!==false){R(r[0]+r[2]-.5,r[1],.5,r[3],shade(c,-.2));R(r[0],r[1]+r[3]-.5,r[2],.5,shade(c,-.14));R(r[0],r[1],.5,r[3]*.7,shade(c,.1))}}
  /* 다리·신발 */
  if(sit){fill(legs[0],L.pants);fill(legs[1],L.pants);R(3,-1,4,1.5,'#2a2a30');R(3,-1,4,.5,'#fff')}
  else if(p==='kick'){fill(legs[0],L.pants);R(-3,-1,3,1,'#2a2a30');R(-3,-.5,3,.5,'#fff');fill(legs[1],L.pants);R(5+Math.max(0,Math.round(Math.sin(t*7)*5)),-8,2,3,'#2a2a30')}
  else{fill(legs[0],L.pants);fill(legs[1],L.pants);
    R(-3+lA,-1,3,1,'#2a2a30');R(-3+lA,-.5,3,.5,'#fff');R(1-lA,-1,3,1,'#2a2a30');R(1-lA,-.5,3,.5,'#fff');
    R(.0,-6,.5,3,shade(L.pants,-.3))}                                    /* 다리 사이 선 */
  /* 몸통 */
  fill([-4,-14+by,8,8],L.shirt);
  R(-4,-8+by,8,.5,shade(L.shirt,-.25));                                  /* 옷 밑단 */
  if(L.tie){R(-.5,-14+by,1.5,1,'#fff');R(0,-13+by,1,5,'#b33');R(0,-13+by,.5,4,shade('#b33',-.25))}
  else{R(-1.5,-14+by,3,1,shade(L.shirt,-.28))}                           /* 목선 */
  /* 팔 + 손 */
  arms.forEach((r,i)=>{fill(r,L.shirt,false);R(r[0]+r[2]-.5,r[1],.5,r[3],shade(L.shirt,-.2));
    if(p==='type'){if(i===1)R(r[0],r[1],r[2],r[3],L.skin)}
    else if(p==='cheer'){R(r[0],r[1],r[2],1.5,L.skin)}
    else{R(r[0],r[1]+r[3]-1.5,r[2],1.5,L.skin)}})
  /* 목 + 머리 */
  R(-1.5,-15.5+by,3,2,shade(L.skin,-.12));
  R(-4,-22+by,8,8,L.skin);
  R(3.5,-22+by,.5,8,shade(L.skin,-.1));R(-4,-14.5+by,8,.5,shade(L.skin,-.1));   /* 얼굴 명암 */
  R(-4.5,-19+by,.5,2,L.skin);R(4,-19+by,.5,2,L.skin);                    /* 귀 */
  /* 머리카락: 앞머리 + 하이라이트 */
  if(L.long){
    R(-5,-23+by,10,3,L.hair);R(-5,-22+by,2,11,L.hair);R(3,-22+by+(hs>0?.5:0),2,11,L.hair);
    R(-5,-12+by,2,1,shade(L.hair,-.25));R(3,-12+by+(hs>0?.5:0),2,1,shade(L.hair,-.25));
  }else{R(-4,-23+by,8,3,L.hair)}
  R(-4,-22+by,2,2,L.hair);R(2.5,-22+by,1.5,2,L.hair);R(-4,-22+by,1,3.5,L.hair);   /* 옆머리·앞머리 */
  R(-1,-21.5+by,3,.5,shade(L.hair,.18));R(-3,-23+by,3,.5,shade(L.hair,.28));        /* 머리 윤기 */
  if(S.stage==='army'&&!o.l){R(-5,-25.5+by,10,3.5,'#3d4a2c');R(-5,-25.5+by,10,.5,shade('#3d4a2c',.2));R(-5,-22.5+by,10,.5,shade('#3d4a2c',-.3))}
  /* 얼굴 */
  const bl=(t%4)<.12,eh=bl?.5:2;
  const eyeX=[-2.5,1.5];
  if(m===-2){
    eyeX.forEach(ex=>{R(ex,-19+by,2,.5,'#222');R(ex,-18.5+by,2,1,'#6a5a7a')});          /* 지친 눈 + 다크서클 */
    R(-3,-21+by,2,.5,'#333');R(-1.5,-20.5+by,1,.5,'#333');R(1.5,-21+by,1.5,.5,'#333');R(1,-20.5+by,1,.5,'#333');
    R(-2,-17+by+Math.round((t*3)%3),1,2,'#7cf');
    R(-1,-14.5+by,3,.5,'#744');R(-1.5,-14+by,.5,.5,'#744');R(2,-14+by,.5,.5,'#744');
  }else{
    eyeX.forEach(ex=>{R(ex,-19.5+by,1.5,eh,'#1e1e26');if(!bl)R(ex+.5,-19.5+by,.5,.5,'#fff')});   /* 눈빛 */
    /* 눈썹: 기분에 따라 */
    if(m<0){R(-3,-21+by,2,.5,OUTH);R(1.5,-21.5+by,2,.5,OUTH)}
    else if(m>0){R(-3,-21+by,2,.5,OUTH);R(1.5,-21+by,2,.5,OUTH)}
    else{R(-3,-21+by,2,.5,OUTH);R(1.5,-21+by,2,.5,OUTH)}
  }
  /* 볼터치 + 입 */
  if(m>0){R(-3.5,-17+by,1.5,1,'#f0a0a0');R(2,-17+by,1.5,1,'#f0a0a0')}
  if(m===-2){}
  else if(m>0){R(-1,-16+by,2.5,.5,'#c55');R(-1.5,-16.5+by,.5,.5,'#c55');R(1.5,-16.5+by,.5,.5,'#c55');R(-.5,-15.5+by,1.5,.5,'#e88')}
  else if(m<0){R(-1,-15+by,2.5,.5,'#744');R(-1.5,-14.5+by,.5,.5,'#744');R(1.5,-14.5+by,.5,.5,'#744')}
  else R(-1,-15.5+by,2,.5,'#744');
  cx.restore();
  companions(x,y,o,p,t);
}
