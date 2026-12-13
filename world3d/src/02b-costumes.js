/* ===== 🧥 직업 전용 옷 65벌 =====
 * 배치안의 직업(TALENTS 55 + 반대 직업 10)마다 옷 색 + 전용 소품(앞치마·가운·모자·손에 든 도구 …)이 다르다.
 * buildPerson({costume:'직업 이름'}) 로 입힌다. 몸에 붙는 것은 costumeBody, 모자·손 도구·신발 위 장식은 costumeEnd 가 그린다(02-person.js 가 부른다). */

(function(){   // 안의 짧은 이름(CB·CH·CP …)이 다른 3D 파일과 겹치지 않게 따로 감싼다
/* ---- 공통 도구 ---- */
const CST_M={};
const cmat=(c,o)=>{if(!o)return mat(c);const k=c+JSON.stringify(o);return CST_M[k]||(CST_M[k]=new THREE.MeshLambertMaterial(Object.assign({color:c},o)))};
const cdbl=c=>cmat(c,{side:THREE.DoubleSide});
const cadd=(geo,mt,x,y,z,par)=>{const m=new THREE.Mesh(geo,mt);m.position.set(x||0,y||0,z||0);m.castShadow=m.receiveShadow=true;par.add(m);return m};
const CG={};
const cg=(k,f)=>CG[k]||(CG[k]=f());
const cbox=(w,h,d,c,x,y,z,par)=>cadd(cg('b'+[w,h,d],()=>new THREE.BoxGeometry(w,h,d)),typeof c==='number'?mat(c):c,x,y,z,par);
const ccyl=(rt,rb,h,c,x,y,z,par,seg)=>cadd(cg('c'+[rt,rb,h,seg],()=>new THREE.CylinderGeometry(rt,rb,h,seg||20)),typeof c==='number'?mat(c):c,x,y,z,par);
const csph=(r,c,x,y,z,par)=>cadd(cg('s'+r,()=>new THREE.SphereGeometry(r,16,12)),typeof c==='number'?mat(c):c,x,y,z,par);
const cdome=(r,c,x,y,z,par,cut)=>cadd(cg('d'+r+(cut||''),()=>new THREE.SphereGeometry(r,26,12,0,Math.PI*2,0,cut||Math.PI/2)),cdbl(c),x,y,z,par);
const ctor=(r,t,c,x,y,z,par,arc)=>cadd(cg('t'+[r,t,arc],()=>new THREE.TorusGeometry(r,t,8,32,arc||Math.PI*2)),typeof c==='number'?mat(c):c,x,y,z,par);
const ctube=(pts,r,c,par)=>cadd(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2]))),40,r,7,false),mat(c),0,0,0,par);
/* 글자·그림이 있는 판 (등번호·이름표·로고) */
const CTX={};
function cLabel(text,fg,bg){const k=text+'|'+fg+'|'+bg;if(CTX[k])return CTX[k];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const hex=n=>'#'+('00000'+n.toString(16)).slice(-6);
  if(bg!=null){g.fillStyle=hex(bg);g.fillRect(0,0,128,128)}g.fillStyle=hex(fg);g.textAlign='center';g.textBaseline='middle';g.font='bold '+(text.length>2?Math.min(52,Math.floor(160/text.length)):text.length>1?78:100)+'px sans-serif';g.fillText(text,64,70);
  const t=new THREE.CanvasTexture(c);return CTX[k]=new THREE.MeshLambertMaterial({map:t,transparent:true,side:THREE.DoubleSide,emissive:0x222222,emissiveMap:t})}
const cplane=(w,h,mt,x,y,z,par)=>cadd(cg('p'+[w,h],()=>new THREE.PlaneGeometry(w,h)),mt,x,y,z,par);
/* 면 하나를 격자로: fn(u,v) → [x,y,z] */
const csheet=(c,fn,par,nu,nv)=>cadd(gridGeo(nu||28,nv||16,fn),cdbl(c),0,0,0,par);

/* ---- 몸에 붙는 것 ---- (x = {body,front,cloth,strip,dot,male,tw,td,hw,hd,skirt,out}) */
const CB={
  apron(x,c,pk,low){const z=(px,y)=>Math.max(x.front(px,y),x.skirt&&y<.82?x.hd+.02+(.82-y)*.3:0),b=low==null?.46:low;
    csheet(c,(u,v)=>{const y=b+(.92-b)*v,w=(.19-.03*v)*x.tw,px=(u*2-1)*w;return [px,y,z(px,y)+.028-.008*Math.pow(u*2-1,4)]},x.body);
    if(low==null){x.cloth(c,.024,(u,v)=>[(u*2-1)*(.125-.02*v)*x.tw,.9+.28*v],14,14);for(const s of[-1,1])x.strip(shade(c,.85),.03,1.17,1.3,y=>s*(.085-(y-1.17)*.15)-.014,y=>s*(.085-(y-1.17)*.15)+.014)}
    x.strip(shade(c,.72),.033,.885,.93,()=>-.165*x.tw,()=>.165*x.tw);
    if(pk!=null)for(const s of[-1,1])csheet(pk,(u,v)=>{const y=.66+.11*v,px=s*.075*x.tw+(u-.5)*.1;return [px,y,z(px,y)+.04]},x.body,8,6)},
  vest(x,c,btn){for(const s of[-1,1])x.cloth(c,.02,(u,v)=>{const y=.8+.48*v,inner=y>1.02?.012+(y-1.02)*.33:.006,outer=x.hw*(y>1.18?1-(y-1.18)*3:.96);return [s*(inner+(Math.max(inner+.02,outer)-inner)*u),y]},16,24);
    for(const y of[.98,.91,.84])x.dot(btn==null?shade(c,.6):btn,-s0(),y,.013,.013,.007,.03)},
  stripes(x,c,n,y0,gap,h){for(let i=0;i<(n||3);i++){const y=(y0||.86)+i*(gap||.11);x.strip(c,.026,y,y+(h||.035),()=>-x.hw*.93,()=>x.hw*.93)}},
  vstripes(x,c,xs){for(const px of xs||[-.12,0,.12])x.strip(c,.024,.8,1.26,()=>px*x.tw-.012,()=>px*x.tw+.012)},
  sash(x,c,sg){const s=sg||1;x.cloth(c,.034,(u,v)=>{const y=.8+.49*v;return [s*(-.19+.36*v)*x.tw+(u-.5)*.085,y]},8,30)},
  zip(x,c){x.strip(c==null?0xc8ccd4:c,.022,.8,1.27,()=>-.007,()=>.007);x.dot(0xc8ccd4,0,1.2,.014,.028,.008,.03)},
  dbl(x,c){for(const s of[-1,1])for(const y of[1.16,1.05,.94])x.dot(c,s*.065*x.tw,y,.019,.019,.011,.028)},
  pockets(x,c,y){for(const s of[-1,1]){x.cloth(c,.025,(u,v)=>[s*(.05+.11*u)*x.tw,(y||.82)+.1*v],8,8);x.strip(shade(c,.75),.031,(y||.82)+.08,(y||.82)+.1,()=>s*.105*x.tw-.055*x.tw,()=>s*.105*x.tw+.055*x.tw)}},
  belt(x,c,buckle,pouch){x.strip(c,.036,.775,.825,()=>-x.hw*1.02,()=>x.hw*1.02);x.dot(buckle==null?0xd8b84a:buckle,0,.8,.036,.03,.014,.038);
    csheet(c,(u,v)=>{const a=Math.PI*.5+Math.PI*u;return [Math.sin(a)*(x.hw+.014),.775+.05*v,Math.cos(a)*(x.hd+.012)]},x.body,24,2);
    if(pouch!=null)for(const px of[-.19,-.11,.11,.19])cbox(.062,.085,.05,pouch,px*x.tw,.76,x.front(px*x.tw,.79)+.045-Math.abs(px)*.1,x.body)},
  reflect(x,c){for(const y of[.87,1.06])x.strip(c||0xe8f060,.027,y,y+.045,()=>-x.hw*.95,()=>x.hw*.95);for(const s of[-1,1])x.strip(0xd8dce0,.031,1.08,1.27,()=>s*.11*x.tw-.018,()=>s*.11*x.tw+.018)},
  badge(x,c,px,y){const X=(px==null?.115:px)*x.tw,Y=y||1.16;x.dot(c,X,Y,.036,.04,.012,.028);x.dot(shade(c,1.25),X,Y,.017,.019,.01,.04)},
  medals(x,n){const C=[0xd83a3a,0x3a6ae8,0x3aa86a,0xe8a02a];for(let i=0;i<(n||3);i++){const px=(.07+i*.042)*x.tw;x.strip(C[i%4],.028,1.12,1.17,()=>px-.015,()=>px+.015);x.dot(0xe8c050,px,1.1,.019,.019,.008,.03)}},
  tag(x,text,fg,bg){cplane(.11,.06,cLabel(text,fg||0x222222,bg==null?0xf4f4f4:bg),.11*x.tw,1.13,x.front(.11*x.tw,1.13)+.034,x.body)},
  num(x,text,fg){cplane(.17,.17,cLabel(text,fg,null),0,1.04,x.front(0,1.04)+.038,x.body);cplane(.22,.22,cLabel(text,fg,null),0,1.06,-x.hd-.03,x.body).rotation.y=Math.PI},
  back(x,text,fg,bg){cplane(.28,.2,cLabel(text,fg,bg),0,1.07,-x.hd-.03,x.body).rotation.y=Math.PI},
  logo(x,text,fg,bg){cplane(.12,.12,cLabel(text,fg,bg),-.11*x.tw,1.15,x.front(-.11*x.tw,1.15)+.036,x.body)},
  lanyard(x,c,card){const f=(px,y)=>[px,y,x.front(px,y)+.04];ctube([[-.08*x.tw,1.32,.07],f(-.055,1.2),f(0,1.05),f(.055,1.2),[.08*x.tw,1.32,.07]],.007,c,x.body);cbox(.085,.11,.014,card==null?0xf4f4f4:card,0,.99,x.front(0,.99)+.045,x.body);cbox(.06,.022,.006,c,0,1.015,x.front(0,.99)+.054,x.body)},
  steth(x){const f=(px,y,o)=>[px,y,x.front(px,y)+(o||.045)];ctube([[0,1.33,-.11],[-.11,1.33,-.02],f(-.1,1.24),f(-.075,1.1),f(-.055,1.02,.055)],.012,0x2a2e3a,x.body);ctube([[0,1.33,-.11],[.11,1.33,-.02],f(.1,1.24),f(.095,1.13),f(.085,1.0,.055)],.012,0x2a2e3a,x.body);
    const d=ccyl(.032,.032,.022,0xc8ced8,.085,.985,x.front(.085,.985)+.062,x.body);d.rotation.x=Math.PI/2},
  chain(x,c,thick){const f=(px,y)=>[px,y,x.front(px,y)+.045];ctube([[-.09*x.tw,1.31,.06],f(-.07,1.18),f(0,1.08),f(.07,1.18),[.09*x.tw,1.31,.06]],thick||.011,c||0xe8c050,x.body);x.dot(c||0xe8c050,0,1.07,.03,.034,.012,.05)},
  cross(x,c){CB.chain(x,c,.006);const z=x.front(0,1.0)+.055;cbox(.022,.11,.012,c||0xd8b84a,0,1.01,z,x.body);cbox(.066,.022,.012,c||0xd8b84a,0,1.03,z,x.body)},
  bowtie(x,c){const z=x.front(0,1.26)+.05;for(const s of[-1,1]){const m=ccyl(.038,.008,.07,c,s*.04,1.265,z,x.body,8);m.rotation.z=s*Math.PI/2}csph(.018,c,0,1.265,z+.008,x.body)},
  scarf(x,c,tail){const r=ctor(.11,.035,c,0,1.315,0,x.body);r.rotation.x=Math.PI/2;r.scale.set(1.15*x.tw,1,1);if(tail!==0){x.cloth(c,.05,(u,v)=>{const y=1.04+.26*v;return [(-.05-.02*(1-v))+(u-.5)*.065,y]},6,14);x.cloth(shade(c,.85),.044,(u,v)=>{const y=1.13+.17*v;return [.03+(u-.5)*.055,y]},6,10)}},
  epaul(x,c,fr){for(const s of[-1,1]){cbox(.12,.03,.13,c,s*.245*x.tw,1.318,0,x.body);if(fr!=null)for(let i=0;i<4;i++)cbox(.014,.055,.014,fr,s*(.3*x.tw),1.285,-.045+i*.03,x.body)}},
  /* 긴 겉옷 · 도포: open = 앞이 벌어진 각도, bot = 아랫단 높이 */
  coat(x,c,bot,open,trim){const b=bot==null?.36:bot,o=open==null?.5:open,T=.82,P=(a,y)=>{const d=T-y,sn=Math.sin(a),cs=Math.cos(a),k=Math.pow(Math.pow(Math.abs(sn),3)+Math.pow(Math.abs(cs),3),-1/3),rz=x.hd+.028+d*.14+(x.skirt?.03+d*.16:0);return [sn*k*(x.hw+.022+d*.15),y,cs*k*rz]};
    csheet(c,(u,v)=>P(o+(Math.PI*2-2*o)*u,T+(b-T)*v),x.body,48,14);
    if(trim!=null){csheet(trim,(u,v)=>{const p=P(o+(Math.PI*2-2*o)*u,b+.04-.04*v);return [p[0]*1.012,p[1],p[2]*1.012]},x.body,48,2);if(o>0)for(const a of[o,Math.PI*2-o])csheet(trim,(u,v)=>{const p=P(a+(u-.5)*.09,T+(b-T)*v);return [p[0]*1.014,p[1],p[2]*1.014]},x.body,2,14)}},
  cape(x,c,lining){const P=(u,v,o)=>{const y=1.3-(1.3-.34)*v,w=.25*x.tw+v*.17;return [(u*2-1)*w,y,-x.hd-.035-v*.2-Math.sin(u*Math.PI*3)*.028*v-o]};csheet(c,(u,v)=>P(u,v,0),x.body,30,20);if(lining!=null)csheet(lining,(u,v)=>P(u,v,-.008),x.body,30,20);
    for(const s of[-1,1])csph(.03,0xe8c050,s*.17*x.tw,1.29,x.hd*.75,x.body)},
  pack(x,c,big){const h=big?.56:.4,z=-x.hd-.09;cbox(.32*x.tw,h,.17,c,0,1.04,z,x.body);cbox(.26*x.tw,.14,.06,shade(c,.75),0,.93,z-.1,x.body);for(const s of[-1,1])x.strip(shade(c,.6),.04,.98,1.3,()=>s*.14*x.tw-.022,()=>s*.14*x.tw+.022)},
  tanks(x,c){const z=-x.hd-.12;for(const s of[-1,1]){ccyl(.075,.075,.56,c,s*.085,1.05,z,x.body);csph(.075,c,s*.085,1.33,z,x.body);ccyl(.025,.025,.06,0x222228,s*.085,1.41,z,x.body)}for(const s of[-1,1])x.strip(0x222228,.04,.9,1.3,()=>s*.13*x.tw-.02,()=>s*.13*x.tw+.02)},
  harness(x,c){for(const s of[-1,1])x.strip(c,.038,.8,1.3,y=>s*(.13-(y-.8)*.03)*x.tw-.022,y=>s*(.13-(y-.8)*.03)*x.tw+.022);x.strip(c,.044,1.03,1.08,()=>-.13*x.tw,()=>.13*x.tw);x.dot(0xc8ccd4,0,1.055,.03,.03,.012,.052)},
  bandolier(x,c){CB.sash(x,c,-1);for(let i=0;i<6;i++){const y=.88+i*.072,px=(.19-.36*((y-.8)/.49))*x.tw;x.dot(0xd8b84a,px,y,.014,.028,.012,.048)}},
  strap(x,c,s){CB.sash(x,c,s||1)},
  ruffle(x,c){for(let i=0;i<4;i++){const y=1.24-i*.05;x.dot(c,0,y,.05-i*.006,.03,.018,.03)}},
  sequins(x,c){for(let i=0;i<46;i++){const u=(i*.618)%1,v=(i*.381)%1,px=(u*2-1)*x.hw*.85,y=.82+v*.44;x.dot(c,px,y,.008,.008,.004,.031)}},
  petticoat(x,c,bot){csheet(c,(u,v)=>{const a=u*Math.PI*2,y=.8+((bot||.2)-.8)*v,w=1+.05*Math.cos(a*16)*v;return [Math.sin(a)*(x.hw+.02+v*.26)*w,y,Math.cos(a)*(x.hd+.03+v*.22)*w]},x.body,96,14)},
  gown(x,c,flare){csheet(c,(u,v)=>{const a=u*Math.PI*2,y=.83-.76*v,sn=Math.sin(a),cs=Math.cos(a),f=(flare==null?.15:flare)*Math.pow(v,2.2),k=Math.pow(Math.pow(Math.abs(sn),3)+Math.pow(Math.abs(cs),3),-1/3);
    return [sn*k*(x.hw+.028+v*.05+f),y,cs*k*(x.hd+.036+v*.05+f)]},x.body,64,24);x.strip(shade(c,1.12),.03,.79,.83,()=>-x.hw,()=>x.hw)},
  sashtext(x,text,fg){const px=-.046*x.tw,y=.996;cplane(.25,.2,cLabel(text,fg,null),px,y,x.front(px,y)+.047,x.body).rotation.z=.93},
  trim(x,c,y){for(const s of[-1,1])x.strip(c,.028,.8,y||1.27,()=>s*x.hw*.9-.016,()=>s*x.hw*.9+.016)},
  vneck(x,c){for(const s of[-1,1])x.strip(c,.028,1.2,1.3,y=>s*(.012+(y-1.2)*.55)-.012,y=>s*(.012+(y-1.2)*.55)+.012)},
  word(x,text,fg,y,w){cplane(w||.3,(w||.3)*.8,cLabel(text,fg,null),0,y||1.12,x.front(0,y||1.12)+.04,x.body)},
  lapel(x,c){for(const s of[-1,1])x.strip(c,.03,.96,1.29,y=>s*(.012+(y-.96)*.22)-.008,y=>s*(.012+(y-.96)*.22)+.012+(y-.96)*.09)},
  collarband(x,c){const r=ctor(.082,.016,c,0,1.34,0,x.body);r.rotation.x=Math.PI/2;r.scale.set(1.05,.95,1)},
  hipcloth(x,c){csheet(c,(u,v)=>{const a=u*Math.PI*2,y=.8-.22*v,w=1+.16*(Math.abs((u*14)%1-.5))*v;return [Math.sin(a)*(x.hw+.03+v*.08)*w,y-.05*Math.abs((u*14)%1-.5)*v,Math.cos(a)*(x.hd+.03+v*.07)*w]},x.body,112,6)}
};
const s0=()=>0;

/* ---- 모자 · 얼굴 (머리 좌표: 눈높이 .39, 정수리 .72) ---- */
const CH={
  cap(h,c,brim,logo,rev){cdome(.4,c,0,.57,-.01,h).scale.set(1,.68,.98);const b=ccyl(.22,.22,.03,brim==null?shade(c,.85):brim,0,.585,rev?-.4:.37,h);b.scale.set(1.2,1,.9);b.rotation.x=rev?-.1:.1;csph(.028,shade(c,.8),0,.845,-.01,h);
    if(logo)cplane(.16,.14,cLabel(logo,0xffffff,null),0,.69,.385,h).rotation.x=-.5},
  swimcap(h,c,stripe){cdome(.39,c,0,.55,-.02,h).scale.set(1,.62,.95);const r=ctor(.385,.016,stripe,0,.56,-.02,h);r.rotation.x=Math.PI/2;r.scale.set(1,.93,1)},
  eyeblack(h){for(const s of[-1,1])cbox(.13,.035,.012,0x14141a,s*.17,.29,.318,h)},
  loupe(h,c){CH.specs(h,c);for(const s of[-1,1]){const l=ccyl(.04,.05,.09,0x2a2e3a,s*.11,.375,.42,h);l.rotation.x=Math.PI/2;csph(.034,cmat(0x80d0ff,{emissive:0x204060}),s*.11,.375,.466,h).scale.z=.3}csph(.05,cmat(0xfff6c0,{emissive:0x9a8a30}),0,.5,.38,h).scale.z=.6},
  inear(h,c){for(const s of[-1,1])csph(.045,c,s*.37,.34,.01,h);ctube([[.37,.32,.02],[.34,.18,.22],[.13,.14,.36]],.009,0x17171d,h);csph(.028,0x17171d,.12,.14,.36,h)},
  earrings(h,c){for(const s of[-1,1]){csph(.022,c,s*.37,.27,.02,h);csph(.034,c,s*.37,.19,.02,h).scale.y=1.4}},
  peaked(h,c,band,badge){ccyl(.47,.4,.17,c,0,.77,-.01,h,28);ccyl(.405,.405,.09,band,0,.66,-.01,h,28);const v=ccyl(.27,.27,.03,0x14141a,0,.615,.31,h);v.scale.set(1.2,1,.85);v.rotation.x=.3;csph(.05,badge==null?0xe8c050:badge,0,.7,.4,h).scale.set(1,1.2,.5)},
  beret(h,c){const m=csph(.43,c,.05,.72,-.02,h);m.scale.set(1.12,.36,1.1);m.rotation.z=-.2;ccyl(.014,.014,.08,c,.08,.9,-.02,h);ccyl(.4,.4,.05,shade(c,.7),0,.66,-.01,h,28)},
  hard(h,c,lamp){cdome(.45,c,0,.61,0,h).scale.set(1,.82,1.06);ccyl(.5,.5,.035,c,0,.62,.02,h,32);cbox(.09,.05,.82,shade(c,1.15),0,.97,0,h);if(lamp){const l=ccyl(.085,.085,.07,0x333a46,0,.76,.44,h);l.rotation.x=Math.PI/2;csph(.06,cmat(0xfff4b0,{emissive:0xaa9a40}),0,.76,.48,h)}},
  toque(h,c){ccyl(.37,.37,.2,c,0,.74,0,h,28);for(const [x,z] of[[0,0],[-.2,.04],[.2,.04],[0,-.2],[0,.2]])csph(.25,c,x,1.02,z,h);ccyl(.33,.37,.24,c,0,.9,0,h,28)},
  fedora(h,c,band){ccyl(.6,.6,.028,c,0,.66,0,h,32);ccyl(.33,.39,.3,c,0,.82,0,h,28);ccyl(.396,.396,.07,band,0,.71,0,h,28);csph(.3,c,0,.95,0,h).scale.set(1,.2,1)},
  straw(h,c,band){ccyl(.76,.76,.025,c,0,.66,0,h,36);cdome(.4,c,0,.66,0,h).scale.set(1,.72,1);ccyl(.405,.41,.08,band,0,.71,0,h,28)},
  bucket(h,c){ccyl(.34,.43,.27,c,0,.77,0,h,28);ccyl(.45,.56,.1,shade(c,.9),0,.62,0,h,28);csph(.34,c,0,.9,0,h).scale.set(1,.15,1)},
  beanie(h,c,pom){cdome(.43,c,0,.6,-.01,h).scale.set(1,.98,1.02);const r=ctor(.415,.055,shade(c,.85),0,.63,-.01,h);r.rotation.x=Math.PI/2;if(pom!=null)csph(.11,pom,0,1.05,-.01,h)},
  pilot(h,c){cdome(.47,c,0,.52,-.04,h,Math.PI*.54).scale.set(1,1,1.04);const v=cadd(cg('visor',()=>new THREE.SphereGeometry(.49,24,8,Math.PI*.15,Math.PI*.7,Math.PI*.27,Math.PI*.14)),cmat(0x203050,{side:THREE.DoubleSide,transparent:true,opacity:.75,emissive:0x102040}),0,.52,-.03,h);
    for(const s of[-1,1])csph(.12,0x3a3a42,s*.45,.38,-.03,h).scale.set(.55,1,1);ctube([[.45,.32,0],[.4,.14,.28],[.12,.12,.4]],.022,0x1a1a20,h);csph(.05,0x1a1a20,.1,.12,.4,h)},
  crown(h,c,gem){ccyl(.34,.31,.12,cdbl(c),0,.8,0,h,28);for(let i=0;i<8;i++){const a=i*Math.PI/4,x=Math.sin(a)*.32,z=Math.cos(a)*.32;ccyl(0,.06,.17,c,x,.93,z,h,8);csph(.028,c,x,1.03,z,h);if(i%2===0)csph(.035,gem,Math.sin(a)*.335,.8,Math.cos(a)*.335,h)}},
  tiara(h,c,gem){for(let i=-3;i<=3;i++){const a=i*.2,H=.13-Math.abs(i)*.025,x=Math.sin(a)*.25,z=.05+Math.cos(a)*.17;csph(.028,c,x,.73,z,h);ccyl(0,.026,H,c,x,.735+H/2,z,h,8);csph(.022,gem,x,.755+H,z,h)}},
  bandana(h,c){cdome(.42,c,0,.6,-.02,h).scale.set(1,.68,1.02);const r=ctor(.405,.032,shade(c,.8),0,.62,-.02,h);r.rotation.x=Math.PI/2;for(const s of[-1,1]){const t=cbox(.07,.2,.025,c,s*.07,.52,-.44,h);t.rotation.z=s*.45}},
  headset(h,c,mic){const a=ctor(.45,.028,c,0,.4,-.02,h,Math.PI);a.scale.set(1,1.02,1);for(const s of[-1,1]){const e=ccyl(.12,.12,.09,c,s*.43,.38,-.02,h);e.rotation.z=Math.PI/2;const p=ccyl(.085,.085,.02,shade(c,1.6),s*.485,.38,-.02,h);p.rotation.z=Math.PI/2}if(mic){ctube([[-.45,.32,0],[-.4,.14,.3],[-.14,.14,.4]],.018,c,h);csph(.042,0x1a1a20,-.12,.14,.4,h)}},
  phones(h,c){const r=ctor(.22,.04,c,0,.0,.02,h);r.rotation.x=Math.PI/2+.25;for(const s of[-1,1]){const e=ccyl(.11,.11,.09,c,s*.23,.0,.12,h);e.rotation.x=Math.PI/2}},
  goggles(h,c,lens,y){const Y=y||.66;for(const s of[-1,1]){const r=ctor(.1,.028,c,s*.13,Y,.375,h);const l=csph(.095,cmat(lens,{transparent:true,opacity:.75,emissive:0x101828}),s*.13,Y,.36,h);l.scale.set(1,1,.35)}cbox(.07,.03,.03,c,0,Y,.39,h);const b=ctor(.39,.022,c,0,Y,-.01,h);b.rotation.x=Math.PI/2;b.scale.set(1.04,1.02,1)},
  specs(h,c){for(const s of[-1,1]){const x=s*.146;for(const [w,H,dx,dy] of[[.22,.02,0,.075],[.22,.02,0,-.065],[.02,.14,-.11,.005],[.02,.14,.11,.005]])cbox(w,H,.02,c,x+dx,.39+dy,.375,h);cbox(.022,.022,.39,c,s*.37,.43,.19,h)}cbox(.08,.018,.02,c,0,.43,.378,h)},
  shades(h,c){for(const s of[-1,1]){const l=cbox(.2,.11,.022,c,s*.146,.39,.375,h);cbox(.022,.028,.39,c,s*.37,.41,.19,h)}cbox(.1,.02,.022,c,0,.425,.378,h)},
  mask(h,c){const m=csph(.27,c,0,.17,.14,h);m.scale.set(1.12,.66,.92);for(const s of[-1,1]){ctube([[s*.25,.24,.3],[s*.36,.34,.12],[s*.37,.38,0]],.01,c,h)}},
  nurse(h,c,mark){const m=ccyl(.27,.32,.17,c,0,.8,.05,h,28);m.scale.set(1.1,1,.75);m.rotation.x=-.12;cbox(.1,.033,.01,mark,0,.815,.29,h);cbox(.033,.1,.01,mark,0,.815,.291,h)},
  top(h,c,band){ccyl(.5,.5,.035,c,0,.7,0,h,32);ccyl(.33,.3,.46,c,0,.94,0,h,28);ccyl(.315,.31,.09,band,0,.76,0,h,28)},
  mirror(h,c){const r=ctor(.4,.022,c,0,.64,-.01,h);r.rotation.x=Math.PI/2+.05;const d=ccyl(.11,.11,.03,cmat(0xd8e8f8,{emissive:0x506070}),.1,.68,.4,h);d.rotation.x=Math.PI/2;csph(.022,0x333a46,.1,.68,.425,h)},
  visor(h,c){const r=ctor(.405,.045,c,0,.62,-.01,h);r.rotation.x=Math.PI/2;const b=ccyl(.27,.27,.03,c,0,.6,.36,h);b.scale.set(1.2,1,.95);b.rotation.x=.18},
  flower(h,cols){for(let i=0;i<14;i++){const a=i/14*Math.PI*2,x=Math.sin(a)*.39,z=Math.cos(a)*.38;csph(.06,cols[i%cols.length],x,.71+.02*(i%2),z,h);csph(.022,0xffe27a,x*1.13,.72+.02*(i%2),z*1.13,h)}},
  pith(h,c,band){cdome(.46,c,0,.65,0,h).scale.set(1,.85,1.08);ccyl(.47,.56,.06,c,0,.645,0,h,32);ccyl(.465,.465,.06,band,0,.69,0,h,32);csph(.045,band,0,1.05,0,h)},
  furhood(h,c,fur){cdome(.5,c,0,.42,-.07,h,Math.PI*.62).rotation.x=-.55;const r=ctor(.45,.09,fur,0,.42,.14,h);r.rotation.x=-.12;r.scale.set(1,1.06,1)},
  welder(h,c){const v=cbox(.62,.34,.05,c,0,.86,.36,h);v.rotation.x=-.75;cbox(.3,.09,.02,cmat(0x102018,{emissive:0x083018}),0,.9,.39,h).rotation.x=-.75;const r=ctor(.4,.03,0x222228,0,.66,0,h);r.rotation.x=Math.PI/2},
  batting(h,c,logo){cdome(.45,c,0,.57,-.01,h).scale.set(1,.9,1.02);const b=ccyl(.26,.26,.045,c,0,.62,.37,h);b.scale.set(1.1,1,.9);const f=csph(.14,c,-.41,.42,-.02,h);f.scale.set(.45,1.1,1);if(logo)cplane(.18,.16,cLabel(logo,0xffffff,null),0,.76,.42,h).rotation.x=-.45}
};

/* ---- 손에 든 것 (팔꿈치 좌표: 손은 y -.3) ---- */
const CP={
  board(g){cbox(.19,.25,.02,0xa87a4a,0,-.33,.08,g);cbox(.16,.2,.006,0xf8f8f8,0,-.34,.093,g);cbox(.07,.03,.015,0xc8ccd4,0,-.215,.095,g);for(let i=0;i<4;i++)cbox(.11,.008,.002,0x8890a0,0,-.29-i*.035,.098,g)},
  book(g,c){cbox(.16,.21,.055,c,0,-.33,.075,g);cbox(.146,.196,.045,0xf4efdc,.012,-.33,.075,g);cbox(.022,.215,.062,shade(c,.8),-.078,-.33,.075,g);cbox(.05,.05,.004,0xe8c050,0,-.31,.106,g)},
  mic(g,c){ccyl(.022,.018,.19,0x222228,0,-.27,.07,g);csph(.055,c||0xb8c0cc,0,-.15,.07,g);ctor(.052,.008,0x333a46,0,-.16,.07,g).rotation.x=Math.PI/2},
  cup(g,c){ccyl(.055,.043,.13,c,0,-.3,.1,g);ccyl(.058,.058,.022,0x5a3a22,0,-.23,.1,g);ccyl(.052,.047,.05,0xc89a6a,0,-.305,.1,g)},
  tray(g){ccyl(.17,.17,.018,0xc8ccd4,0,-.27,.14,g,28);for(const [x,c] of[[-.06,0x8a1a2a],[.07,0xe8b04a]]){ccyl(.035,.022,.07,cmat(c,{transparent:true,opacity:.85}),x,-.19,.14,g);ccyl(.006,.006,.05,0xe8f0f8,x,-.245,.14,g)}},
  glass(g){ccyl(.05,.02,.07,cmat(0x9a1a30,{transparent:true,opacity:.85}),0,-.2,.08,g);ccyl(.006,.006,.09,0xe8f0f8,0,-.275,.08,g);ccyl(.035,.035,.006,0xe8f0f8,0,-.32,.08,g)},
  bottle(g,c){ccyl(.042,.042,.19,c,0,-.29,.07,g);ccyl(.016,.03,.09,c,0,-.155,.07,g);cbox(.06,.07,.004,0xf4efdc,0,-.3,.114,g)},
  wrench(g){cbox(.035,.27,.022,0xb8c0cc,0,-.32,.07,g);const a=ctor(.048,.02,0xb8c0cc,0,-.47,.07,g,Math.PI*1.5);a.rotation.z=Math.PI*.75},
  case(g,c){cbox(.11,.23,.33,c,0,-.5,.02,g);ctor(.05,.012,shade(c,.7),0,-.38,.02,g,Math.PI).rotation.y=Math.PI/2;cbox(.115,.02,.34,0xd8b84a,0,-.47,.02,g)},
  tablet(g,c){cbox(.2,.27,.018,0x1a1a22,0,-.33,.08,g);cbox(.176,.24,.004,cmat(c||0x6ab8ff,{emissive:0x1a4a70}),0,-.33,.092,g)},
  laptop(g){cbox(.28,.022,.2,0xb8bec8,0,-.32,.14,g);const s=cbox(.28,.19,.014,0xb8bec8,0,-.225,.235,g);cbox(.25,.165,.003,cmat(0x102a18,{emissive:0x0a3a1a}),0,-.225,.225,g);for(let i=0;i<4;i++)cbox(.1+(i%2)*.06,.01,.002,cmat(0x60f090,{emissive:0x207040}),-.04,-.17-i*.033,.222,g)},
  phone(g,c){cbox(.08,.16,.02,0x14141a,0,-.3,.07,g);cbox(.068,.14,.004,cmat(c||0x8ad8ff,{emissive:0x205070}),0,-.3,.083,g)},
  lens(g){ctor(.08,.016,0xd8b84a,0,-.17,.08,g);csph(.076,cmat(0xbfe4ff,{transparent:true,opacity:.5}),0,-.17,.08,g).scale.z=.2;ccyl(.018,.018,.13,0x5a3a22,0,-.3,.08,g)},
  scales(g){ccyl(.01,.01,.22,0xd8b84a,0,-.2,.09,g);cbox(.27,.014,.014,0xd8b84a,0,-.1,.09,g);for(const s of[-1,1]){ccyl(.003,.003,.12,0xd8b84a,s*.13,-.16,.09,g);ccyl(.055,.04,.018,0xd8b84a,s*.13,-.225,.09,g)}},
  gavel(g){ccyl(.015,.015,.22,0x8a5a30,0,-.27,.08,g).rotation.x=.3;const h=ccyl(.045,.045,.14,0x6a4220,0,-.16,.113,g);h.rotation.z=Math.PI/2},
  wand(g){const w=ccyl(.011,.011,.34,0x14141a,0,-.24,.14,g);w.rotation.x=1.0;const t=ccyl(.013,.013,.06,0xf4f4f4,0,-.15,.28,g);t.rotation.x=1.0;csph(.038,cmat(0xfff08a,{emissive:0xa08a20}),0,-.12,.33,g)},
  pins(g){for(const [x,c] of[[-.07,0xe8402a],[.07,0x2a8ae8]]){ccyl(.04,.014,.17,c,x,-.21,.09,g);csph(.042,0xf4f4f4,x,-.12,.09,g);ccyl(.012,.012,.1,0xd8b84a,x,-.34,.09,g)}},
  pan(g){ccyl(.11,.09,.04,0x2a2a30,0,-.3,.24,g,24);ccyl(.095,.095,.008,0xffc23a,0,-.277,.24,g,24);csph(.035,0xff8a1a,.01,-.27,.24,g).scale.y=.5;cbox(.03,.022,.16,0x14141a,0,-.3,.08,g)},
  whisk(g){ccyl(.018,.018,.13,0xc8ccd4,0,-.29,.08,g);for(let i=0;i<4;i++){const r=ctor(.045,.004,0xc8ccd4,0,-.17,.08,g);r.rotation.y=i*Math.PI/4;r.scale.y=1.6}},
  scissors(g){for(const s of[-1,1]){const b=cbox(.016,.19,.008,0xd8dde6,s*.025,-.19,.08,g);b.rotation.z=s*.28;ctor(.03,.01,0x3a6ae8,-s*.03,-.3,.08,g)}},
  dryer(g){const b=ccyl(.055,.045,.17,0xe84a7a,0,-.22,.13,g);b.rotation.x=Math.PI/2;cbox(.04,.13,.04,0xc83a6a,0,-.31,.08,g);ccyl(.035,.035,.04,0x222228,0,-.22,.23,g).rotation.x=Math.PI/2},
  shovel(g){ccyl(.018,.018,.72,0x8a6438,0,-.3,.1,g);cbox(.17,.2,.03,0x8a929c,0,-.76,.1,g);ccyl(.012,.012,.13,0x5a3a22,0,.07,.1,g).rotation.z=Math.PI/2},
  hoe(g){ccyl(.018,.018,.78,0x8a6438,0,-.28,.1,g);cbox(.2,.05,.12,0x6a727c,0,.12,.15,g)},
  trowel(g){ccyl(.018,.018,.1,0x8a5a30,0,-.3,.08,g);const t=ccyl(0,.065,.17,0x9aa2ac,0,-.18,.08,g,4);t.scale.z=.25},
  brush(g,c){ccyl(.012,.012,.28,0x8a6438,0,-.22,.08,g);ccyl(.02,.012,.05,0xc8ccd4,0,-.07,.08,g);ccyl(.002,.02,.07,c||0xe8402a,0,-.02,.08,g)},
  palette(g){const p=ccyl(.15,.15,.018,0xc89a6a,0,-.31,.11,g,24);p.rotation.x=1.25;p.scale.set(1.15,1,.85);[0xe8402a,0x2a6ae8,0xffd23f,0x2aa86a,0xf4f4f4,0xb06aff].forEach((c,i)=>{const a=i*1.05;csph(.028,c,Math.cos(a)*.1,-.29+Math.sin(a)*.07,.13,g).scale.z=.5})},
  camera(g){cbox(.19,.12,.09,0x1a1a20,0,-.3,.11,g);const l=ccyl(.048,.048,.08,0x2a2a32,0,-.3,.19,g);l.rotation.x=Math.PI/2;ccyl(.032,.032,.006,cmat(0x3a6ae8,{emissive:0x102050}),0,-.3,.233,g).rotation.x=Math.PI/2;cbox(.05,.035,.05,0x333a46,-.05,-.22,.11,g);csph(.016,0xe8402a,.06,-.235,.11,g)},
  clapper(g){cbox(.25,.15,.022,0x14141a,0,-.34,.09,g);const t=cbox(.25,.045,.026,0xf4f4f4,0,-.225,.09,g);t.rotation.z=.22;for(const x of[-.08,0,.08]){const s=cbox(.035,.045,.028,0x14141a,x,-.225+x*.22,.091,g);s.rotation.z=.75}for(let i=0;i<3;i++)cbox(.18,.008,.002,0xf4f4f4,0,-.31-i*.038,.103,g)},
  mega(g){const h=ccyl(.11,.035,.22,0xf4f4f4,0,-.22,.17,g);h.rotation.x=Math.PI/2;const r=ctor(.11,.012,0xe8402a,0,-.22,.28,g);ccyl(.022,.022,.11,0xe8402a,0,-.3,.09,g)},
  ball(g,c,line,r){const R=r||.11;csph(R,c,0,-.36,.1,g);for(const a of[0,Math.PI/2]){const t=ctor(R*1.005,.006,line,0,-.36,.1,g);t.rotation.y=a}ctor(R*1.005,.006,line,0,-.36,.1,g).rotation.x=Math.PI/2},
  soccer(g){csph(.12,0xf4f4f4,0,-.37,.11,g);for(const [x,y,z] of[[0,0,1],[0,1,.2],[1,0,.2],[-1,0,.2],[0,-1,.2],[.6,.6,.6],[-.6,-.6,.6],[0,0,-1]]){const l=Math.hypot(x,y,z);csph(.038,0x14141a,x/l*.096,-.37+y/l*.096,.11+z/l*.096,g)}},
  bat(g){ccyl(.042,.018,.6,0xc89a5a,0,-.06,.1,g).rotation.x=.2;csph(.025,0x8a5a30,0,-.36,.04,g)},
  glove(g,c){csph(.11,c,0,-.34,.06,g).scale.set(1,1.1,.65);for(let i=-1;i<=1;i++)csph(.035,c,i*.065,-.43,.07,g).scale.y=1.7},
  walkie(g){cbox(.075,.15,.045,0x1a1a20,0,-.3,.08,g);ccyl(.008,.008,.11,0x1a1a20,.02,-.17,.08,g);csph(.012,cmat(0x50e070,{emissive:0x208030}),-.02,-.245,.105,g)},
  torch(g){const b=ccyl(.035,.035,.2,0x2a2a32,0,-.3,.13,g);b.rotation.x=Math.PI/2;const h=ccyl(.055,.038,.06,0xb8c0cc,0,-.3,.25,g);h.rotation.x=Math.PI/2;csph(.042,cmat(0xfff4b0,{emissive:0xb0a040}),0,-.3,.28,g).scale.z=.4},
  money(g){for(let i=0;i<5;i++){const b=cbox(.17,.085,.006,i%2?0x7ac87a:0x9ad89a,0,-.3+i*.006,.09+i*.007,g);b.rotation.z=(i-2)*.16}cbox(.035,.09,.004,0xf4efdc,0,-.29,.128,g)},
  flag(g,c,text){ccyl(.012,.012,.66,0xc8ccd4,0,-.06,.09,g);cplane(.24,.16,cLabel(text||' ',0xffffff,c),.125,.18,.09,g)},
  map(g){const a=cbox(.13,.18,.008,0xf0e2b8,-.065,-.31,.11,g);a.rotation.y=.35;const b=cbox(.13,.18,.008,0xe8d8a8,.065,-.31,.11,g);b.rotation.y=-.35;cbox(.05,.012,.002,0xc83a3a,.05,-.29,.122,g).rotation.z=.6},
  flask(g,c){ccyl(.022,.085,.13,cmat(c||0x60e8a0,{transparent:true,opacity:.8,emissive:0x104830}),0,-.3,.09,g);ccyl(.022,.022,.08,cmat(0xdff0ff,{transparent:true,opacity:.55}),0,-.2,.09,g);for(const [x,y] of[[.01,-.13],[-.015,-.08]])csph(.014,cmat(c||0x60e8a0,{transparent:true,opacity:.7}),x,y,.09,g)},
  tooth(g){csph(.075,0xf8f8f8,0,-.29,.09,g).scale.set(1,.85,.8);for(const s of[-1,1])ccyl(.028,.008,.09,0xf8f8f8,s*.033,-.36,.09,g);ccyl(.006,.006,.2,0xc8ccd4,.1,-.24,.09,g);ccyl(.03,.03,.006,0xd8e8f8,.1,-.13,.09,g).rotation.x=Math.PI/2},
  mortar(g){ccyl(.085,.05,.09,0xd8d0c0,0,-.32,.11,g);ccyl(.07,.07,.01,0x6a8a3a,0,-.272,.11,g);const p=ccyl(.022,.014,.17,0x8a6438,.04,-.22,.11,g);p.rotation.z=-.5},
  herbs(g){ccyl(.03,.024,.09,0x8a6438,0,-.3,.09,g);for(let i=0;i<9;i++){const a=i*.7,l=csph(.045,i%2?0x3a9a4a:0x5ab85a,Math.cos(a)*.05,-.2+(i%3)*.03,.09+Math.sin(a)*.04,g);l.scale.set(.5,1.2,.35);l.rotation.z=Math.cos(a)*.7}},
  syringe(g){const b=ccyl(.028,.028,.17,cmat(0xdff0ff,{transparent:true,opacity:.75}),0,-.24,.09,g);ccyl(.022,.022,.08,cmat(0x60b8ff,{emissive:0x103050}),0,-.27,.09,g);ccyl(.004,.004,.09,0xb8c0cc,0,-.11,.09,g);ccyl(.04,.04,.012,0xc8ccd4,0,-.37,.09,g)},
  pill(g){ccyl(.055,.055,.12,0xe89a3a,0,-.3,.09,g);ccyl(.06,.06,.035,0xf4f4f4,0,-.22,.09,g);cbox(.07,.05,.004,0xf4f4f4,0,-.31,.147,g)},
  pet(g){const c=0xc89060;csph(.085,c,0,-.29,.13,g);csph(.062,c,0,-.19,.16,g);for(const s of[-1,1]){ccyl(0,.028,.07,shade(c,.75),s*.042,-.125,.16,g,6);csph(.01,0x14141a,s*.022,-.18,.218,g)}csph(.011,0x3a2018,0,-.205,.222,g)},
  score(g){for(const s of[-1,1]){const p=cbox(.13,.18,.006,0xf8f4e8,s*.07,-.3,.11,g);p.rotation.y=-s*.3;for(let i=0;i<4;i++){const l=cbox(.09,.006,.002,0x222228,s*.07,-.25-i*.032,.117,g);l.rotation.y=-s*.3}}},
  block(g){[[0xe8402a,-.05,-.36],[0x2a8ae8,.06,-.36],[0xffd23f,.005,-.265]].forEach(([c,x,y])=>cbox(.095,.095,.095,c,x,y,.11,g));cplane(.07,.07,cLabel('ㄱ',0x222222,null),.005,-.265,.16,g)},
  beads(g){for(let i=0;i<20;i++){const a=i/20*Math.PI*2;csph(.022,0x6a3a1a,Math.sin(a)*.075,-.36+Math.cos(a)*.11,.07,g)}csph(.032,0x8a4a20,0,-.485,.07,g)},
  moktak(g){csph(.095,0xa86a30,0,-.32,.12,g).scale.set(1,.85,1);cbox(.14,.016,.06,0x5a3418,0,-.32,.19,g);ccyl(.013,.013,.2,0x8a5a30,.1,-.26,.1,g).rotation.z=-.7},
  bible(g){CP.book(g,0x2a1a12);cbox(.018,.09,.005,0xe8c050,0,-.32,.108,g);cbox(.06,.018,.005,0xe8c050,0,-.3,.109,g)},
  stick(g,c){ccyl(.02,.02,.62,c,0,-.14,.09,g);csph(.052,0xe8c050,0,.19,.09,g);ctor(.07,.01,0xe8c050,0,.19,.09,g)},
  brief(g){CP.case(g,0x3a2418)},
  bag(g,c,sym){csph(.13,c,0,-.45,.05,g).scale.set(1,.9,.85);ccyl(.035,.07,.08,c,0,-.33,.05,g);ctor(.04,.012,0x5a4020,0,-.32,.05,g).rotation.x=Math.PI/2;cplane(.1,.1,cLabel(sym||'₩',0xffe27a,null),0,-.45,.165,g)},
  box(g,c,text){cbox(.22,.16,.18,c,0,-.36,.12,g);cbox(.23,.04,.19,shade(c,1.2),0,-.29,.12,g);cplane(.15,.09,cLabel(text,0xffffff,0xc83a3a),0,-.37,.212,g)},
  bouquet(g){ccyl(.07,.015,.18,0xf4e8d0,0,-.31,.09,g);[0xe84a7a,0xffd23f,0xf4f4f4,0xff8a6a,0xb06aff].forEach((c,i)=>{const a=i*1.26;csph(.043,c,Math.cos(a)*.055,-.2+(i%2)*.025,.09+Math.sin(a)*.045,g)})},
  ice(g){ccyl(.018,.018,.5,0x8a929c,0,-.2,.09,g);cbox(.26,.035,.035,0xc8d0da,0,.05,.09,g);ccyl(.03,.03,.14,0xe8402a,0,-.32,.09,g)},
  fin(g){cbox(.1,.3,.02,0xf4c02a,0,-.46,.08,g);cbox(.19,.17,.015,0xf4c02a,0,-.66,.08,g);cbox(.08,.11,.07,0x1a1a20,0,-.3,.08,g)},
  rock(g){const m=cadd(cg('rk',()=>new THREE.DodecahedronGeometry(.085,0)),cmat(0x8ab8d8,{emissive:0x1a3040}),0,-.32,.1,g);csph(.02,cmat(0xffffff,{emissive:0x888888}),.04,-.28,.17,g)},
  pot(g){ccyl(.045,.085,.07,0xc8905a,0,-.34,.12,g);ccyl(.085,.055,.09,0xc8905a,0,-.26,.12,g);ccyl(.05,.045,.05,0xb87a48,0,-.19,.12,g);ctor(.072,.007,0x5a3418,0,-.29,.12,g).rotation.x=Math.PI/2},
  dice(g){[[-.05,0],[.06,.08]].forEach(([x,y])=>{cbox(.085,.085,.085,0xf8f8f8,x,-.32+y,.11,g);for(const [dx,dy] of[[0,0],[-.022,.022],[.022,-.022]])csph(.009,0xc82020,x+dx,-.32+y+dy,.155,g)})},
  trophy(g){ccyl(.05,.065,.05,0x1a1a20,0,-.36,.1,g);ccyl(.012,.018,.09,0xe8c050,0,-.29,.1,g);ccyl(.065,.025,.09,0xe8c050,0,-.2,.1,g);for(const s of[-1,1])ctor(.035,.009,0xe8c050,s*.065,-.19,.1,g)},
  cards(g){for(let i=0;i<5;i++){const a=(i-2)*.3,c=cbox(.07,.12,.004,0xfafafa,Math.sin(a)*.09,-.29+Math.cos(a)*.08,.09+i*.005,g);c.rotation.z=-a;csph(.013,i%2?0xc8202a:0x17171d,Math.sin(a)*.1,-.29+Math.cos(a)*.1,.096+i*.005,g).scale.z=.2}},
  hoop(g){ctor(.3,.018,0xf0c040,.04,-.55,.08,g)},
  knife(g){cbox(.035,.1,.022,0x1a1a20,0,-.3,.08,g);cbox(.03,.17,.008,0xc8d0da,0,-.17,.08,g);cbox(.07,.015,.03,0x3a3a42,0,-.248,.08,g)}
};

/* ---- 65벌 ---- [옷 색, {f:여자 차림, hat, body:[...], head:[...], hand:[오른손, 왼손], boots, gloves, pads}] */
const K=(top,bottom,o)=>Object.assign({top,bottom,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222228,cap:null},o);
const W=0xf4f6f8,N=0x1f2a48,BK=0x17171d,GD=0xe8c050,RD=0xc8242c,BL=0x2a5ac8,GR=0x2a8a5a;
const COSTUMES={
  /* 의료 */
  '정신과 의사':K(0xbcd0c0,0x4a4e5a,{jacket:0xf2f4f6,body:[['coat',0xf2f4f6,.4,.55],['lanyard',0x5a8a7a],['pockets',0xe4e8ec,.84]],head:[['specs',0x6a5a4a]],hand:[['board'],['cup',0x6a8a7a]],f:{skirt:true}}),
  '치과의사':K(0x2ab0c0,0x2ab0c0,{jacket:0xf6f8fa,shoe:W,gloves:0x8ad8f0,body:[['coat',0xf6f8fa,.36,.5,0x2ab0c0],['lapel',0x2ab0c0],['tag','치과',W,0x1a8a9a],['pockets',0xe4eaee,.84]],head:[['loupe',0x333a46],['mask',0xaee4ec]],hand:[['tooth'],['board']]}),
  '한의사':K(0xe8dcc0,0x34405a,{jacket:0xf8f6ee,tie:0x2a5a3a,shoe:0x3a2a1a,body:[['coat',0xf8f6ee,.34,.4,0x2a6a44],['lapel',0x2a6a44],['logo','韓',W,0x2a6a44],['pockets',0xece8da,.84],['tag','한의원',W,0x6a4a2a]],head:[['specs',0x6a4a2a]],hand:[['herbs'],['mortar']]}),
  '수의사':K(0x3a9a6a,0x3a9a6a,{shoe:W,body:[['steth'],['pockets',0x2a7a52,.83],['logo','🐾',W,null]],hand:[['pet'],['syringe']]}),
  '약사':K(0xd8ecd8,0x44485a,{jacket:0xfafcfa,body:[['coat',0xfafcfa,.46,.45,0x3aaa6a],['tag','약',W,0x2a9a5a],['pockets',0xe8f0ea,.83]],head:[['specs',0x3a6a4a]],hand:[['pill'],['board']],f:{skirt:true}}),
  '간호사':K(0xf4a8c0,0xf4a8c0,{shoe:W,body:[['pockets',0xe488a4,.83],['lanyard',0xc84a6a],['zip',W]],head:[['nurse',0xfafafa,0xe8405a]],hand:[['syringe'],['board']],f:{skirt:true}}),
  /* 법·행정 */
  '법조인':K(W,BK,{jacket:BK,tie:0x5a1a6a,body:[['coat',BK,.14,.28,0x5a1a6a],['strap',0x5a1a6a,1],['strap',0x5a1a6a,-1],['badge',GD,.13,1.14]],hand:[['gavel'],['book',0x6a1a1a]]}),
  '외교관':K(W,0x1a2244,{jacket:0x1a2244,tie:0x1a4a9a,body:[['sash',0x2a6ac8,1],['medals',2],['badge',GD,-.1,.9],['ruffle',W]],hand:[['brief'],['flag',0x2a6ac8,'★']],f:{skirt:true,tie:null}}),
  '정보요원':K(W,BK,{jacket:BK,tie:BK,gloves:BK,hat:1,body:[['coat',0x2a2a32,.34,.42],['belt',0x14141a,0x8a929c]],head:[['shades',0x08080c],['fedora',0x23232b,0x0e0e12]],hand:[['phone',0x60f0a0],['brief']]}),
  '경찰관':K(0x8ab4e8,N,{tie:N,shoe:0x101014,hat:1,body:[['badge',GD,.11,1.16],['belt',BK,0xc8ccd4,0x222228],['epaul',N],['tag','경찰',W,N]],head:[['peaked',N,0x2a6ac8,GD]],hand:[['walkie']]}),
  '소방관':K(0x2a2a32,0x3a3a30,{jacket:0xc8682a,shoe:BK,hat:1,boots:0x17171d,gloves:0x8a6a2a,body:[['coat',0xc8682a,.44,.22],['reflect'],['back','119',0xfff060,0x2a2a32],['tanks',0xd8c030]],head:[['hard',0xd8262c,1]],hand:[['torch']]}),
  '정치인':K(W,0x2a2e3e,{jacket:0x2a2e3e,tie:RD,body:[['sash',RD,-1],['badge',GD,.13,1.18],['tag','1',W,RD]],hand:[['mega'],['flag',RD,'1']],f:{skirt:true,tie:null,ribbon:RD}}),
  /* 금융·경영 */
  '회계·세무사':K(0xe8eef4,0x4a4e5a,{tie:0x2a7a5a,body:[['vest',0x5a6474,0xc8ccd4],['lanyard',0x2a7a5a]],head:[['specs',0x8a6a3a],['visor',0x2a8a5a]],hand:[['tablet',0x9ad8a0],['case',0x2a3a32]],hat:1,f:{skirt:true,tie:null}}),
  '금융인':K(0xbcd4f0,0x243050,{jacket:0x243050,tie:GD,body:[['stripes',0x3a4a74,4,.83,.11,.008],['chain',GD,.006],['pockets',0x1c2844,.82]],hand:[['phone',0x70f090],['bag',0x8a7a4a,'₩']],f:{skirt:true,tie:null}}),
  /* IT·공학 */
  '개발자':K(0x2a2e3a,0x3a5a8a,{shoe:W,body:[['zip',0x50e890],['logo','</>',0x60f090,null],['pockets',0x22262f,.8]],head:[['phones',0x50e890]],hand:[['laptop'],['cup',0x2a2e3a]]}),
  '엔지니어':K(0xdfe6ee,0x3a4050,{tie:0x2a4a7a,hat:1,boots:0x6a4a2a,body:[['vest',0x2a5aa8,GD],['belt',0x3a2a1a,GD,0x6a4a2a]],head:[['hard',W]],hand:[['tablet',0x80c0ff],['wrench']]}),
  '건축·정비':K(0x9aa0a8,0x34507a,{shoe:0x5a3a22,hat:1,boots:0x8a6438,gloves:0xc89a40,pads:0x2a2a30,body:[['vest',0xf4a020,0x2a2a30],['reflect',0xe8f060],['belt',0x5a3a1a,0xc8ccd4,0x8a5a2a]],head:[['hard',0xf4c02a]],hand:[['wrench'],['case',0xc82a2a]]}),
  /* 운동 */
  '축구선수':K(0xd8202a,W,{shoe:0x18d0d0,armF:'skin',shin:'skin',captain:0xffd23f,shorts:[W,.29,.148,0xd8202a],socks:[0xd8202a,.08,W],body:[['vneck',W],['trim',W],['num','10',W],['logo','★',GD,null]],hand:[['soccer']]}),
  '야구선수':K(0xf4f4f0,0xf4f4f0,{shoe:BK,hat:1,armF:0x1c2c58,shin:0x1c2c58,socks:[0x1c2c58,.04,W],body:[['vstripes',0x8a96b8,[-.19,-.13,-.07,.07,.13,.19]],['zip',0x1c2c58],['vneck',0x1c2c58],['word','SEOUL',0x1c2c58,1.14,.3],['num','27',0xc8242c],['belt',0x1c2c58,0xc8ccd4]],head:[['cap',0x1c2c58,0x14204a,'S'],['eyeblack']],hand:[['bat'],['glove',0x8a4a20]]}),
  '농구선수':K(0x5a22b8,0x5a22b8,{shoe:0xf4f4f4,armU:'skin',armF:'skin',shin:'skin',wrist:0xffc62a,shorts:[0x5a22b8,.37,.162,0xffc62a],socks:[0xf4f4f4,.22,0x5a22b8],boots:0xe8402a,body:[['vneck',0xffc62a],['trim',0xffc62a],['word','LIONS',0xffc62a,1.18,.26],['num','23',0xffc62a]],hand:[['ball',0xe87a2a,0x2a1a10,.13]]}),
  '수영선수':K(0x1a5cd8,0x14284a,{shoe:W,hat:2,body:[['coat',0x14284a,.3,.6,0x40d8f0],['zip',W],['stripes',0x40d8f0,2,.9,.07,.022],['back','KOR',W,0x1a5cd8]],head:[['swimcap',0x14284a,0x40d8f0],['phones',0x17171d]],hand:[['bottle',0x40d8f0]]}),
  /* 군 */
  '특수부대':K(0x2e3428,0x2e3428,{shoe:BK,hat:1,boots:0x17171d,gloves:BK,pads:0x14140f,body:[['harness',0x17190f],['belt',0x17190f,0x3a3a30,0x3a4228],['pockets',0x3a4228,.92],['pack',0x2a3022]],head:[['hard',0x3a4228],['goggles',0x14141a,0x8a6a20,.7]],hand:[['walkie'],['torch']]}),
  '전투기 조종사':K(0x5a6a44,0x5a6a44,{shoe:BK,hat:1,boots:0x222228,gloves:0x8a7a4a,body:[['zip',0xc8b860],['harness',0x3a4a2a],['logo','✈',W,0x2a5ac8],['tag','TOP',W,0x3a4a2a]],head:[['pilot',0xd8dce4]],hand:[['board']]}),
  '장교':K(0xd8d0b0,0x3d4a2c,{jacket:0x3d4a2c,tie:0x26261c,hat:1,gloves:W,body:[['medals',4],['epaul',0x2a321e,GD],['belt',0x5a3a1a,GD],['dbl',GD]],head:[['peaked',0x3d4a2c,0x14140f,GD]],hand:[['stick',0x2a1a10]]}),
  '부사관':K(0x55663c,0x46542f,{shoe:BK,hat:1,boots:0x3a2a1a,pads:0x2e3820,body:[['pockets',0x4a5a34,1.06],['pockets',0x4a5a34,.82],['belt',0x26261c,0x8a929c,0x3a4228],['tag','하사',W,0x2a321e],['back','ROK',0x1a1a10,null]],head:[['beret',0x1a1a1a]],hand:[['walkie']]}),
  /* 스타·공연 */
  '미스코리아':K(0x17171d,0x17171d,{jacket:0x17171d,shoe:BK,body:[['lapel',0x33333f],['bowtie',BK],['sash',0xf4f4f0,1],['sashtext','KOREA',0x8a1a2a]],hand:[['bouquet']],f:{top:0xd8b878,jacket:null,bottom:0xd8b878,shoe:GD,armU:'skin',armF:'skin',body:[['gown',0xd8b878,.17],['sequins',0xfff2c8],['sash',0xf8f8f4,1],['sashtext','KOREA',0x8a1a2a],['chain',0xe8f0ff,.006]],head:[['tiara',GD,0xbfeaff],['earrings',0xe8f4ff]]}}),
  '아이돌':K(0xf4f4f6,0x14141a,{jacket:0x14141a,shoe:W,body:[['collarband',BK],['harness',0xc8ccd8],['chain',0xd8dce4,.008],['belt',BK,0xd8dce4],['pockets',0x26262e,.82]],head:[['inear',0xd8dce4],['earrings',0xd8dce4]],hand:[['mic',0xc8ccd8]],f:{jacket:0xf4f4f8,top:0x17171d,skirt:true,boots:0x17171d,body:[['collarband',BK],['trim',0xc8b8f0],['belt',BK,0xd8dce4],['chain',0xd8dce4,.007],['sequins',0xc8b8f0]]}}),
  '배우':K(W,0x0f1226,{jacket:0x171c3a,shoe:BK,body:[['lapel',0x08080e],['bowtie',BK],['tag','▲',W,0x171c3a]],hand:[['trophy']],f:{top:0x0f6a52,jacket:null,bottom:0x0f6a52,armU:'skin',armF:'skin',body:[['gown',0x0f6a52,.11],['chain',0xf4f4ff,.006]],head:[['earrings',GD]]}}),
  '마술사':K(0x17171d,0x17171d,{jacket:0x3a1a44,shoe:BK,body:[['coat',0x3a1a44,.34,.55,0x8a5aa8],['collarband',0x17171d],['chain',0xc8ccd4,.007],['belt',BK,0xc8ccd4]],head:[['earrings',0xc8ccd4]],hand:[['cards'],['dice']]}),
  '곡예사':K(0x0f7a8a,0x0f7a8a,{shoe:0xd8b898,armU:'skin',armF:'skin',wrist:0xf4f0e8,body:[['strap',0xf0a020,1],['strap',0xe8447a,-1],['sequins',0xfff0c0],['belt',0xe8447a,0xf0a020],['collarband',0xf0a020]],hand:[['hoop']]}),
  /* 음악 */
  '가수':K(0x17171d,0x17171d,{jacket:0x2a3ab8,boots:0x17171d,body:[['sequins',0x9ad0ff],['scarf',0xc8d8ff],['belt',0x14141a,0xc8d8ff]],hand:[['mic']],f:{skirt:true}}),
  '래퍼':K(0xe8e8e8,0x6a6a72,{jacket:0xd8302a,shoe:W,hat:1,body:[['chain',GD,.02],['logo','★',W,null],['stripes',W,1,.8,0,.05],['num','94',W]],head:[['cap',BK,0xd8302a,'G',1],['shades',GD]],hand:[['mic',GD]]}),
  '피아니스트':K(W,BK,{jacket:BK,shoe:BK,body:[['coat',BK,.3,1.5],['bowtie',BK],['vest',0xf0ece0,GD]],hand:[['score']],f:{top:0x14141a,jacket:null,skirt:true,body:[['petticoat',0x17171d,.14],['chain',0xf4f4f4,.006],['sequins',0xc8c8e0]]}}),
  /* 미디어 */
  '크리에이터':K(0xffd030,0x3a4a7a,{shoe:W,hat:1,body:[['logo','▶',W,0xe8202a],['pockets',0xf0b820,.82],['strap',0x3a3a42,-1]],head:[['beanie',0xe8445a,W],['phones',0x17171d]],hand:[['camera'],['phone',0xff80a0]]}),
  '기자':K(W,0x5a5248,{jacket:0xc8ac7a,tie:0x6a4a2a,shoe:0x5a3a22,hat:1,body:[['coat',0xc8ac7a,.34,.42],['lanyard',RD],['belt',0x8a6a42,0x5a3a22],['tag','PRESS',W,0x222228]],head:[['fedora',0x8a7450,0x3a2a1a]],hand:[['mic',0x3a6ae8],['board']],f:{tie:null,skirt:true}}),
  '프로게이머':K(0x14141c,0x22222e,{jacket:0x14141c,shoe:W,body:[['zip',0xc040ff],['stripes',0xc040ff,1,1.18,0,.03],['stripes',0x30e0f0,1,1.13,0,.018],['back','T1',0x30e0f0,null],['logo','GG',0xffffff,0x8a2ac8]],head:[['headset',0xc040ff,1]],hand:[['phone',0xc040ff],['bottle',0x30e0f0]]}),
  /* 예술·창작 */
  '영화감독':K(0x222228,0x4a4a52,{jacket:0x4a5a38,boots:0x5a4430,hat:1,body:[['vest',0x5a6a44,0x2a2a20],['pockets',0x4a5a38,.86],['scarf',0xc8702a]],head:[['cap',BK,BK,'ACT'],['shades',0x17171d]],hand:[['mega'],['clapper']]}),
  '화가·사진작가':K(0xf0ead8,0x5a5a78,{shoe:0x6a4a2a,hat:1,body:[['apron',0x8a9ab0,0x6a7a94],['sequins',0xe8603a],['scarf',0xd8404a]],head:[['beret',0xb8202a]],hand:[['brush',0x2a6ae8],['palette']]}),
  '디자이너':K(BK,0x8a2a5a,{shoe:W,body:[['lanyard',0xe8447a,0xfff0f4],['belt',0xe8c050,BK],['strap',0xf4f4f4,1],['chain',0xc8ccd4,.006]],head:[['shades',0xe8447a]],hand:[['tablet',0xf0a0d0],['scissors']],f:{skirt:true}}),
  /* 과학 */
  'NASA 연구원':K(0x2a4aa8,0x2a4aa8,{shoe:W,gloves:W,boots:W,body:[['zip'],['logo','NASA',W,0xc8242c],['belt',0x1c3478,0xc8ccd4],['stripes',W,1,1.2,0,.016],['pockets',0x22408c,.86]],head:[['headset',W,1]],hand:[['tablet',0x80ffd0]]}),
  '극지 연구원':K(0x3a3a46,0x2a2e3c,{jacket:0xd83a28,shoe:BK,hat:1,boots:0x3a2a20,gloves:0x17171d,body:[['coat',0xd83a28,.44,.18,0xf0e8d8],['zip',0x222228],['reflect',0xd8dce0],['pack',0x3a3a46,1]],head:[['furhood',0xd83a28,0xe8dcc8],['goggles',0x222228,0xf0a030,.66]],hand:[['ice'],['flask',0x8ad8ff]]}),
  '해양 탐사원':K(0x14305a,0x14305a,{jacket:0x14305a,shoe:BK,hat:1,gloves:0x17171d,boots:0xf4c02a,body:[['zip',0xf4c02a],['vest',0xe8782a,BK],['tanks',0xf4c02a],['belt',BK,0xc8ccd4,0x6a6a72]],head:[['goggles',0xf4c02a,0x60d8f0,.62],['phones',0x222228]],hand:[['fin'],['torch']]}),
  /* 탐험·여행 */
  '고고학자':K(0xcbb487,0x8a7650,{jacket:0x9a7a4a,shoe:0x5a3a22,hat:1,boots:0x6a4a2a,body:[['coat',0x9a7a4a,.56,.7],['strap',0x5a3a1a,1],['belt',0x4a2a10,GD,0x7a5a30],['pockets',0x8a6a3a,.9]],head:[['pith',0xd8c090,0x6a4a2a]],hand:[['brush',0xe8d8a8],['pot']]}),
  '승무원':K(W,0x14284a,{jacket:0x14284a,shoe:BK,hat:1,body:[['scarf',0xe8404a],['badge',GD,.11,1.14],['dbl',GD]],head:[['peaked',0x14284a,0xc8242c,GD]],hand:[['tray']],gloves:W,f:{skirt:true}}),
  '여행 가이드':K(0x2ab098,0xb8a070,{shoe:0x5a4a3a,hat:1,body:[['pack',0xe8782a],['lanyard',0xe8782a],['logo','✈',W,null],['belt',0x6a5030,GD,0x8a7050]],head:[['bucket',0xe8d8a0],['shades',0x3a2a1a]],hand:[['flag',0xf47a20,'GO'],['map']]}),
  /* 교육 */
  '교사':K(0xf4f0e8,0x4a4652,{jacket:0x8a6444,tie:0x2a5a4a,body:[['vest',0x6a8a5a,0xd8b84a],['tag','선생님',BK,W]],head:[['specs',0x6a4a2a]],hand:[['stick',0x6a4a2a],['book',0x2a5a8a]],f:{skirt:true,tie:null}}),
  '상담원':K(0xf8f0e4,0x6a6a7a,{jacket:0x8ab4a4,shoe:0x5a4a42,body:[['coat',0x8ab4a4,.54,.65],['scarf',0xf0c0a8],['logo','♥',0xe86a7a,null]],head:[['headset',0x5a7a6a,1]],hand:[['cup',0xf0a890],['board']],f:{skirt:true}}),
  /* 요리·음료 */
  '소믈리에':K(W,BK,{tie:0x6a1228,shoe:BK,body:[['vest',0x5a0e22,GD],['apron',0x17171d,null,.3],['chain',0xc8ccd4,.009],['badge',GD,.12,1.17]],hand:[['glass'],['bottle',0x1a3a22]]}),
  '요리':K(0xfafafa,0x3a3a42,{jacket:0xfafafa,shoe:BK,hat:1,body:[['dbl',BK],['scarf',0xd8202a],['apron',0xe8e8ec,null,.34]],head:[['toque',0xfafafa]],hand:[['pan'],['whisk']]}),
  '바리스타':K(0xf0ece0,0x2a2a30,{shoe:0x5a3a22,hat:1,body:[['apron',0x6a4424,0x52321a],['logo','☕',W,null],['bowtie',0x3a2418]],head:[['cap',0x3a2a1a,0x2a1a10,'☕']],hand:[['cup',0xf4f4f0],['pot']]}),
  /* 서비스·돌봄 */
  '미용사':K(BK,BK,{shoe:W,body:[['apron',0x8a2a6a,0x6a1a4a,.58],['belt',0x3a2a3a,0xc8ccd4,0x5a3a52],['chain',0xc8ccd4,.006]],hand:[['scissors'],['dryer']]}),
  '농부':K(0xd84a3a,0x3a5a8a,{shoe:0x3a2a1a,hat:1,boots:0x4a5a3a,gloves:0xd8d0b8,body:[['stripes',0xf0c0a0,3,.95,.1,.014],['apron',0x3a5a8a,0x2a4a74,.56],['scarf',0xf4f0e0,0]],head:[['straw',0xe0c068,0x2a7a3a]],hand:[['hoe'],['herbs']]}),
  '어린이집 교사':K(0xfff6d8,0x6a8ac0,{shoe:W,body:[['apron',0xffd040,0xff8a9a,.52],['tag','🌼',BK,W],['logo','🐥',BK,null]],hand:[['block'],['book',0x5ac88a]],f:{skirt:true}}),
  /* 믿음 */
  '목사':K(W,BK,{jacket:BK,shoe:BK,body:[['coat',BK,.16,.12],['strap',0x6a2a9a,1],['strap',0x6a2a9a,-1],['cross',0xd8dce4]],hand:[['bible']]}),
  '스님':K(0x9a9a8a,0x8a8a7a,{jacket:0x9a9a8a,shoe:0x4a4438,bald:true,body:[['coat',0x9a9a8a,.18,.22],['sash',0x8a3a1a,1],['belt',0x5a5448,0x5a5448]],hand:[['moktak'],['beads']]}),
  /* 반대 직업 (잘 안 풀린 길) */
  '지역의 왕':K(BK,BK,{jacket:0x23232b,shoe:0x08080c,hat:0,body:[['coat',0x17171d,.3,.6,0x8a7440],['chain',GD,.018],['belt',BK,GD]],head:[['shades',0x08080c],['crown',GD,0xd8202a]],hand:[['bat']],gloves:BK}),
  '교주':K(0xfaf8f0,0xf4f0e4,{jacket:0xf4f0e0,shoe:0xf0ecd8,body:[['coat',0xf4f0e0,.12,.3,GD],['cape',GD,0x7a3ac8],['cross',GD],['belt',0x7a3ac8,GD]],head:[['tiara',GD,0xb060ff]],hand:[['stick',0x8a6a20],['book',0x7a3ac8]]}),
  '장기매매 브로커':K(0x6a7a6a,0x23232b,{jacket:0x2c3430,shoe:0x14140f,hat:1,gloves:0x8ad8b0,body:[['coat',0x2c3430,.3,.45],['scarf',0x4a1a1a,0],['strap',0x5a4a2a,-1]],head:[['mask',0x8ab8a8],['fedora',0x1c221e,0x4a1a1a]],hand:[['box',0xd8e8f0,'냉장'],['syringe']]}),
  '로맨스 스캠 사기꾼':K(0xfff0f4,0x4a3a52,{jacket:0xd86a8a,tie:0xf4c0d0,shoe:0x5a2a3a,body:[['coat',0xd86a8a,.5,.75],['ruffle',W],['logo','♥',0xff2a5a,null],['chain',GD,.008]],head:[['shades',0xc84a7a]],hand:[['phone',0xff90b8],['bouquet']]}),
  '승부조작 브로커':K(0x1a3a2a,0x2a2a2a,{jacket:0x3a5a48,shoe:W,hat:1,body:[['zip',GD],['stripes',W,2,1.16,.05,.014],['chain',GD,.012]],head:[['cap',0x1a3a2a,BK,'7'],['shades',0x14281c]],hand:[['money'],['phone',0x70f090]]}),
  '불법 용병':K(0x4a3a2a,0x3a342a,{shoe:BK,hat:1,boots:0x2a2018,gloves:0x3a2a1a,pads:0x1c1a14,body:[['vest',0x5a4a30,0x2a2418],['bandolier',0x3a2410],['belt',0x2a1a0a,0x8a929c,0x4a3a20],['pack',0x4a4030]],head:[['bandana',0x8a1a1a]],hand:[['knife'],['walkie']]}),
  '보이스피싱 총책':K(0xd8dce4,0x1e2030,{jacket:0x1e2030,tie:0x2a8a7a,shoe:BK,body:[['stripes',0x34384c,5,.82,.09,.006],['lanyard',0x2a8a7a,0x14141a],['badge',0x50e8b0,-.11,1.15]],head:[['headset',BK,1],['shades',0x0a3028]],hand:[['phone',0x50ffb0],['money']]}),
  '사이버 렉카':K(0x8a3ac8,0x23232b,{jacket:0x2a1a3a,shoe:W,hat:1,body:[['zip',0xff3a5a],['logo','LIVE',W,0xe8202a],['back','폭로',0xffe27a,0x8a1a3a],['strap',0x17171d,1]],head:[['beanie',0x17171d],['headset',0xff3a5a,1]],hand:[['camera'],['mega']]}),
  '도굴·밀렵꾼':K(0x5a5238,0x3a3424,{jacket:0x4a4430,shoe:0x2a2014,hat:1,boots:0x3a2a18,gloves:0x6a5a3a,pads:0x2a2418,body:[['pack',0x6a5830,1],['bandolier',0x2a2010],['scarf',0x6a4a3a,0],['belt',0x3a2a10,0x8a7a4a,0x5a4a28]],head:[['hard',0x6a6248,1],['mask',0x4a4236]],hand:[['shovel'],['bag',0x8a7048,'?']]}),
  '가짜 식품업자':K(0xe8ece4,0x4a5248,{shoe:W,hat:1,boots:0x8ab89a,gloves:0xf0d040,body:[['apron',0x3a7a5a,0x2a5a42,.38],['tag','100%',W,0xc8242c],['logo','천연',W,0x2a9a4a]],head:[['cap',W,0x2a9a4a,'정품'],['mask',0xf4f4f4],['shades',0x2a3a2a]],hand:[['flask',0xc0e040],['box',0xc89a60,'특품']]})
};
window.COSTUMES=COSTUMES;
/* 게임의 직업 이름 → 옷 이름 */
const COSTUME_ALIAS={'변호사':'법조인','검사':'법조인','판사':'법조인','회계사':'회계·세무사','세무사':'회계·세무사','회계·세무':'회계·세무사','요리사':'요리','화가':'화가·사진작가','사진작가':'화가·사진작가','자동차 정비사':'건축·정비','심리상담사':'상담원','유치원 교사':'어린이집 교사','패션 디자이너':'디자이너','국회의원':'정치인','지방의원':'정치인','항공 승무원':'승무원','도굴꾼':'도굴·밀렵꾼'};
const costumeName=t=>{const n=String(t||'').replace(/ \(.*\)$/,'');return COSTUMES[n]?n:COSTUMES[COSTUME_ALIAS[n]]?COSTUME_ALIAS[n]:null};
/* 옷 색·플래그 (여자 차림 반영) */
/* 물속 장면용 (목록 65벌에는 없는 변형) */
const VARIANTS={'수영선수·경기':{top:0x14284a,bottom:0x14284a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x40d8f0,cap:null,hat:2,armU:'skin',armF:'skin',shin:'skin',body:[['trim',0x40d8f0],['back','KOR',0xf4f6f8,0x1a5cd8]],head:[['swimcap',0x1a5cd8,0x40d8f0],['goggles',0x14141a,0x40d8f0,.5]]}};
/* opt: noProp 손에 든 것 없이(게임·장면이 도구를 쥐어 준다) · noHead 모자 없이 · skip 뺄 장식 · swap 색 바꾸기 {원래:새 색} · over 항목 덮어쓰기 */
function costumeOutfit(name,male,opt){const key=VARIANTS[name]?name:costumeName(name),c=COSTUMES[key]||VARIANTS[key];if(!c)return null;const {f,...b}=c;let o=Object.assign({},male||!f?b:Object.assign({},b,f));
  if(opt){if(opt.tint!=null){const main=o.jacket!=null?o.jacket:o.top;if(main!==opt.tint)opt=Object.assign({},opt,{swap:Object.assign({[main]:opt.tint},opt.swap)})}if(opt.swap){const S2=opt.swap,m=v=>Array.isArray(v)?v.map(m):typeof v==='number'&&S2[v]!=null?S2[v]:v;for(const k in o)o[k]=m(o[k])}
    if(opt.noProp)o.hand=null;if(opt.noHead){o.head=null;o.hat=0}if(opt.skip)o.body=(o.body||[]).filter(p=>!opt.skip.includes(p[0]));if(opt.over)Object.assign(o,opt.over)}
  o.costume=key;return o}
window.costumeName=costumeName;window.costumeOutfit=costumeOutfit;
/* 02-person.js 가 부른다: 몸통 */
function costumeBody(x){for(const p of x.out.body||[])try{CB[p[0]](x,...p.slice(1))}catch(e){console.warn('옷 장식',x.out.costume,p[0],e)}}
/* 02-person.js 가 부른다: 모자 · 손 · 장화 · 장갑 · 무릎보호대 */
function costumeEnd(x){
  const o=x.out,run=(f,el,args)=>{try{f(el,...args)}catch(e){console.warn('옷 장식',o.costume,e)}};
  for(const p of o.head||[])run(CH[p[0]],x.head,p.slice(1));
  x.arms.forEach((a,i)=>{const el=a.userData.elbow,s=i?1:-1,h=(o.hand||[])[i?0:1];if(!el)return;
    if(o.gloves!=null){ccyl(.075,.066,.09,o.gloves,s*.02,-.22,.004,el);csph(.075,o.gloves,s*.02,-.3,.008,el).scale.set(.95,1.15,.85)}
    if(h){const g=new THREE.Group();g.position.x=s*.035;el.add(g);run(CP[h[0]],g,h.slice(1))}});
  x.arms.forEach((a,i)=>{const el=a.userData.elbow,s=i?1:-1;if(!el)return;
    if(o.wrist!=null)ccyl(.082,.078,.06,o.wrist,s*.02,-.2,.004,el);
    if(i&&o.captain!=null)ccyl(.1,.098,.07,o.captain,s*.022,-.2,0,a)});
  x.legs.forEach(l=>{const kn=l.userData.knee;if(!kn)return;const k=x.lsz,open=(rt,rb,h,c,y,par)=>cadd(cg('o'+[rt,rb,h],()=>new THREE.CylinderGeometry(rt,rb,h,24,1,true)),cdbl(c),0,y,0,par);
    if(o.shorts){const [c,len,r,line]=o.shorts;open(.135*k,r*k,len,c,.02-len/2,l);if(line!=null)open(r*k*1.015,r*k*1.02,.035,line,.04-len,l)}
    if(o.socks){const [c,top,band]=o.socks,h=.34-top;open(.118*k,.112*k,h,c,-top-h/2,kn);if(band!=null)open(.122*k,.121*k,.035,band,-top-.035,kn)}
    if(o.boots!=null){ccyl(.122*k,.124*k,.19,o.boots,0,-.235,0,kn);ccyl(.134*k,.134*k,.035,shade(o.boots,.8),0,-.14,0,kn)}
    if(o.pads!=null){const m=csph(.085*k,o.pads,0,-.01,.085*k,kn);m.scale.set(1,1.15,.6)}});
}
/* 📏 모자·장비는 키에 넣지 않는다.
 * 게임들은 캐릭터의 바깥 상자(Box3)를 재서 키를 맞추는데, 높은 모자·깃발까지 키로 치면 몸이 그만큼 작아진다(요리사 모자 15%).
 * 옷이 새로 붙인 것에 extra 표시를 하고, 상자를 잴 때 건너뛴다. */
const marked=(roots,f)=>{const old=new Set();roots.forEach(r=>r&&r.traverse(o=>old.add(o)));f();roots.forEach(r=>r&&r.traverse(o=>{if(!old.has(o))o.userData.extra=1}))};
if(!THREE.Box3.prototype.skipsExtra){const grow=THREE.Box3.prototype.expandByObject;
  THREE.Box3.prototype.expandByObject=function(o){return o.userData&&o.userData.extra?this:grow.apply(this,arguments)};THREE.Box3.prototype.skipsExtra=true}
window.costumeBody=x=>marked([x.body],()=>costumeBody(x));
window.costumeEnd=x=>marked([x.head,...x.arms,...x.legs],()=>costumeEnd(x));
})();
