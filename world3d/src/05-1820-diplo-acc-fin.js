/* ===== 🌐 외교관 · 🧾 회계·세무사 · 💹 금융인 단계 장면 13개 =====
 * 외교관   diplo_cable(2) 외교 전문 송수신실 · diplo_treaty(3) 조약 서명식 · diplo_evac(5) 전세기 교민 귀환
 * 회계·세무사 acc_inventory(2) 창고 재고 실사 · acc_season(2-3) 5월 신고 시즌 영수증 산 · acc_forensic(3-4) 분식회계 추적실
 *          acc_taxaudit(4-5) 세무조사 대응 · acc_award(5) 납세자의 날 훈장
 * 금융인   fin_vault(1) 은행 금고 시재 점검 · fin_factory(2) 애널리스트 기업 탐방 · fin_street(1-2) 증권가 출근길
 *          fin_crash(3-4) 폭락장 비상 대응 · fin_forum(4-5) 설산 국제 금융 포럼
 * 주인공 자세는 77-work-scenes.js 의 slPoseOf. */
(function(){
  const PI=Math.PI;
  const init=k=>{k.ticks=[];return k};
  const G=(k,w,h,d,c,x,y,z)=>glow(w,h,d,c,x,y,z,k.root);
  const SPH=(k,r,c,x,y,z,em,op)=>k.M(new THREE.SphereGeometry(r,16,12),c,x,y,z,em,op);
  const CYL=(k,rt,rb,h,c,x,y,z,em)=>k.M(new THREE.CylinderGeometry(rt,rb,h,18),c,x,y,z,em);
  const W=fn=>{try{fn()}catch(e){console.warn('diplo-acc-fin scene',e)}};
  const last=k=>k.root.children[k.root.children.length-1];
  const OPEN=(k,top,bot)=>{for(let i=1;i<=4;i++)if(k.root.children[i])k.root.children[i].visible=false;
    const sky=(w,h,x,y,z,ry)=>canvasPlane(w,h,64,256,(c,cw,ch)=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,cw,ch)},k.root,x,y,z,ry);
    sky(k.W*3,k.H*3,0,k.H*1.2,-k.D/2-k.D*.9,0);sky(k.D*3,k.H*3,-k.W/2-k.W*.9,k.H*1.2,0,PI/2)};
  const SUIT=(c,t)=>GKOUT(0xf4f4f6,c||0x2a2a3a,{jacket:c||0x2a2a3a,tie:t||0x8a2a3a});
  const KR=(c,w,h)=>{c.fillStyle='#fafafa';c.fillRect(0,0,w,h);c.fillStyle='#c8302a';c.beginPath();c.arc(w/2,h/2,h*.25,PI,0);c.fill();c.fillStyle='#2a4a9a';c.beginPath();c.arc(w/2,h/2,h*.25,0,PI);c.fill();c.fillStyle='#14141a';for(const [x,y] of[[.18,.22],[.82,.22],[.18,.78],[.82,.78]])c.fillRect(w*x-6,h*y-8,12,16)};
  const FLAG2=(c,w,h)=>{c.fillStyle='#2a8a4a';c.fillRect(0,0,w/3,h);c.fillStyle='#fafafa';c.fillRect(w/3,0,w/3,h);c.fillStyle='#e8a020';c.fillRect(w*2/3,0,w/3,h)};
  const flagPole=(k,x,z,draw,h)=>{h=h||2.4;k.B(.05,h,.05,0xc8c8d0,x,h/2,z,{ns:true});SPH(k,.06,0xd8b84a,x,h+.04,z);canvasPlane(.9,.6,90,60,draw,k.root,x+.47,h-.4,z);return last(k)};
  const ticker=(k,w,h,x,y,z,ry,rows)=>{const st={t:0};canvasPlane(w,h,Math.round(w*80),Math.round(h*80),(c,cw,ch)=>{c.fillStyle='#08080c';c.fillRect(0,0,cw,ch);c.font=`bold ${Math.round(ch/(rows||3)*.55)}px 'Malgun Gothic',sans-serif`;
      const N=['삼성전자','현대차','KOSPI','NASDAQ','원/달러','금','BTC','S&P500','LG화학','카카오','NAVER','국채 10년'];for(let r=0;r<(rows||3);r++){let x=-((st.t*60*(r%2?1.3:1))%600);for(let i=0;i<14;i++){const up=((i*7+r*3)%5)>1,n=N[(i+r*4)%N.length],v=((i*37+r*11)%90)/10;c.fillStyle=up?'#ff4a4a':'#4a8aff';c.fillText(`${n} ${up?'▲':'▼'}${v.toFixed(1)}%`,x+i*150,ch/(rows||3)*(r+.72))}}},k.root,x,y,z,ry);const it=CPS[CPS.length-1];k.ticks.push(T=>{st.t=T;if(Math.floor(T*6)%2===0)it.run()});return it};

  /* ======================= 외교관 ======================= */
  /* 2단계: 외교 전문 송수신실 — 세계 시계, 암호 전문 출력기, 봉인된 외교 행낭 */
  W(()=>{const k=init(GK('diplo_cable',16,12,4.4,0x3a4256,0xdcd8cc,0x2a3242,'wood',{pos:[6.6,4.4,8],look:[-.6,1.6,-2.4]},{hemi:.8,sun:.4},0xdcd8cc,{x:-1.6,y:0,z:-1.3,yaw:PI}));const{B,M,zb}=k;
    const CITY=[['서울',9],['워싱턴',-5],['파리',1],['베이징',8],['나이로비',3],['리우',-3]];const st={t:0};
    CITY.forEach(([n,o],i)=>{const x=-5.5+i*2.2;canvasPlane(1.6,1.6,160,160,(c,w,h)=>{c.fillStyle='#14141a';c.fillRect(0,0,w,h);c.fillStyle='#f4f4f6';c.beginPath();c.arc(w/2,70,56,0,PI*2);c.fill();const hr=((st.t/60+o)%12)/12*PI*2,mn=(st.t%60)/60*PI*2;c.strokeStyle='#14141a';c.lineWidth=5;c.beginPath();c.moveTo(w/2,70);c.lineTo(w/2+Math.sin(hr)*30,70-Math.cos(hr)*30);c.stroke();c.lineWidth=3;c.beginPath();c.moveTo(w/2,70);c.lineTo(w/2+Math.sin(mn)*46,70-Math.cos(mn)*46);c.stroke();
      c.fillStyle='#ffd447';c.font="bold 20px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText(n,w/2,152)},k.root,x,3.2,zb+.06)});const clocks=CPS.slice(-6);
    /* 세계 지도 + 전문이 오가는 선 */
    canvasPlane(12,1.2,1200,120,(c,w,h)=>{c.fillStyle='#1a2a4a';c.fillRect(0,0,w,h);c.fillStyle='#3a5a8a';for(const [x,y,rx,ry] of[[.18,.45,.12,.3],[.3,.75,.05,.2],[.5,.4,.08,.25],[.55,.7,.06,.25],[.72,.4,.16,.3],[.85,.8,.05,.15]]){c.beginPath();c.ellipse(w*x,h*y,w*rx,h*ry,0,0,PI*2);c.fill()}
      const p=(st.t*.3)%1;c.strokeStyle='#ffd447';c.lineWidth=2;for(const [a,b] of[[.8,.25],[.8,.5],[.8,.72],[.8,.55]]){c.beginPath();c.moveTo(w*a,h*.4);c.quadraticCurveTo(w*(a+b)/2,0,w*b,h*.45);c.stroke();const x=w*(a+(b-a)*p);c.fillStyle='#fff';c.beginPath();c.arc(x,h*.45-Math.sin(p*PI)*h*.4,4,0,PI*2);c.fill()}},k.root,0,1.75,zb+.06);const map=last(k);const mapIt=CPS[CPS.length-1];
    /* 암호 전문 출력기 (종이가 길게 흘러나온다) */
    const TX=-1.6,TZ=-2.4;B(2.6,.08,1.1,0xd8d0c0,TX,.78,TZ);for(const [dx,dz] of[[-1.2,-.45],[1.2,-.45],[-1.2,.45],[1.2,.45]])B(.08,.76,.08,0x5a4a3a,TX+dx,.38,TZ+dz,{ns:true});
    B(.9,.35,.6,0x4a5a4a,TX-.5,1.0,TZ-.1);G(k,.5,.06,.02,0x7aff7a,TX-.5,1.12,TZ+.21);const paper=B(.6,.02,1,0xfafaf4,TX-.5,.9,TZ+.6,{ns:true});
    k.mon(TX+.7,1.1,TZ-.2,0x7affb0);B(.6,.03,.22,0x2a2a32,TX+.7,.84,TZ+.15,{ns:true});
    k.sign('3급 비밀 · 전문 수신',TX-.5,1.33,TZ-.1,.9,.16,'#ffd447','#3a1a1a',14);
    /* 봉인된 외교 행낭 (빨간 봉인 끈) */
    for(let i=0;i<5;i++){const x=3.4+(i%3)*.95,z=-1.6+Math.floor(i/3)*1;const b=B(.8,.55,.5,0x8a6a3a,x,.28+(i>2?0:0),z);B(.82,.06,.52,0xc8302a,x,.42,z,{ns:true});SPH(k,.07,0xc8302a,x,.46,z+.27)}
    k.sign('외교 행낭 · DIPLOMATIC BAG',4.4,1.4,-.4,2.2,.3,'#f4f0e8','#3a2a1a',20);
    /* 금고 · 깃발 · 직원 */
    B(1.2,1.8,.8,0x5a5a62,6.6,.9,zb+.6);CYL(k,.18,.18,.06,0xc8c8d0,6.6,1.1,zb+1.02).rotation.x=PI/2;
    flagPole(k,-7,zb+1,KR,2.6);
    k.npc(.6,-2.8,-PI*.3,'idle',false,31,SUIT(0x2a3a5a,0x2a4a9a));k.npc(4.2,-.2,PI*.9,'idle',true,45,SUIT(0x3a3a46,0xc8302a));
    k.sign('외교부 전문 상황실 · 24시간',0,4.05,zb+.08,4,.42,'#f4f0e8','#2a3242',26);
    k.lamp(TX,2.6,TZ+.5,0xffe8c8,.7,6);
    k.ticks.push(T=>{st.t=T*40;if(Math.floor(T*4)%2===0){clocks.forEach(c=>c.run());mapIt.run()}paper.scale.z=.6+((T*.15)%1)*1.2;paper.position.z=TZ+.2+paper.scale.z*.5});GFIN(k)});

  /* 3단계: 조약 서명식 — 두 나라 국기, 가죽 서명 폴더, 터지는 플래시 */
  W(()=>{const k=init(GK('diplo_treaty',22,14,6.4,0x6a1a22,0xf0e8d8,0xc8a860,'wood',{pos:[0,4.4,10.8],look:[0,2,-3]},{hemi:1,sun:.5},0xf0e8d8,{x:-1.3,y:0,z:-2.2,yaw:PI*.04}));const{B,M,zb}=k;
    /* 무대 벽: 커튼 + 금색 문장 */
    for(let i=0;i<12;i++)B(1.6,6,.2,i%2?0x7a1a2a:0x8a2a3a,-8.8+i*1.6,3,zb+.15,{ns:true});
    canvasPlane(5.4,1,540,100,(c,w,h)=>{c.fillStyle='#f4f0e8';c.fillRect(0,0,w,h);c.fillStyle='#6a1a22';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('대한민국 · 가나 자유무역협정 서명식',w/2,64)},k.root,0,4.6,zb+.3);
    /* 국기 두 줄 */
    for(let i=0;i<3;i++){flagPole(k,-4.6-i*1.2,zb+1,KR,3);flagPole(k,3.6+i*1.2,zb+1,FLAG2,3)}
    /* 서명 테이블: 녹색 천 + 가죽 폴더 + 만년필 + 작은 탁상 국기 */
    B(4.4,.1,1.3,0x2a5a3a,0,.82,-3);B(4.4,.74,1.3,0x2a4a32,0,.4,-3);
    const folders=[];for(const x of[-1.1,1.1]){const f=B(.9,.04,.65,0x5a1a1a,x,.9,-3.05,{ns:true});B(.82,.005,.58,0xfafaf4,x,.925,-3.05,{ns:true});B(.02,.02,.4,0x14141a,x+.3,.94,-2.95,{ns:true}).rotation.y=.5;folders.push(f)}
    for(const [x,d] of[[-1.9,KR],[1.9,FLAG2]]){B(.02,.5,.02,0xc8c8d0,x,1.12,-3.4,{ns:true});canvasPlane(.36,.24,72,48,d,k.root,x+.19,1.28,-3.4)}
    k.chair(-1.1,-2.1,0x6a1a22);k.chair(1.1,-2.1,0x6a1a22);
    k.npc(1.3,-2.2,-PI*.04,'wave',true,52,SUIT(0x14141a,0xe8a020));   // 상대국 대표
    k.npc(-3,-3.6,0,'idle',false,40,SUIT(0x2a2a3a,0x2a4a9a));k.npc(3,-3.6,0,'idle',true,46,SUIT(0x2a2a3a,0x2a8a4a));
    /* 기자단 + 플래시 */
    const press=[];for(let i=0;i<10;i++)press.push({x:-5+i*1.1,z:2.4+(i%2)*.7,yaw:PI,top:[0x2a2a32,0x4a4a56,0xf4f4f6][i%3],bottom:0x2a2a32,ph:i});PEOPLE(k,press,{anim:'still'});
    const fl=[];for(let i=0;i<10;i++){B(.3,.22,.2,0x14141a,-5+i*1.1,1.6,2.2+(i%2)*.7,{ns:true});fl.push(G(k,.12,.12,.06,0xffffff,-5+i*1.1,1.75,2.08+(i%2)*.7))}
    for(let i=0;i<3;i++){B(.1,1.5,.1,0x2a2a32,-7+i*7,.75,4.4,{ns:true});B(.6,.4,.5,0x14141a,-7+i*7,1.6,4.4)}
    B(16,.2,4,0x8a1a2a,0,.1,-2.4);    // 레드카펫 단상
    k.lamp(0,4.6,-1,0xfff0d0,1,10);
    k.ticks.push(T=>{fl.forEach((f,i)=>{f.visible=Math.sin(T*9+i*2.3)>.92});folders[0].rotation.y=Math.sin(T*.5)*.04});GFIN(k)});

  /* 5단계: 전세기 교민 귀환 — 활주로의 전세기, 트랩에서 내리는 교민, 태극기를 든 환영 인파 */
  W(()=>{const k=init(GK('diplo_evac',36,26,12,0x5a5a62,0x9ac8e8,0x4a4a52,'stone',{pos:[14,7.4,16],look:[-2,2.6,-4]},{hemi:1,sun:.7},0x9ac8e8,{x:2.2,y:0,z:2.6,yaw:-PI*.6}));const{B,M}=k;OPEN(k,'#5a9ad8','#f0d8b8');
    /* 활주로 선 */
    for(let i=0;i<10;i++)B(2,.02,.3,0xf4f4f6,-16+i*3.6,.02,4.6,{ns:true});
    /* 전세기 */
    const P=new THREE.Group();P.position.set(-4,0,-6);k.root.add(P);const BB=Bx(P);
    {const f=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,20,20),new THREE.MeshLambertMaterial({color:0xf4f4f6}));f.rotation.z=PI/2;f.position.y=3.2;P.add(f);
     const n=new THREE.Mesh(new THREE.SphereGeometry(1.5,18,12),new THREE.MeshLambertMaterial({color:0xf4f4f6}));n.scale.x=1.6;n.position.set(10,3.2,0);P.add(n);
     const t=new THREE.Mesh(new THREE.ConeGeometry(1.5,4,18),new THREE.MeshLambertMaterial({color:0xf4f4f6}));t.rotation.z=PI/2;t.position.set(-12,3.4,0);P.add(t)}
    BB(5,.25,18,0xe8e8ee,0,2.8,0);BB(2.6,4,.25,0x2a4a9a,-12,6,0);BB(20,.4,.04,0x2a4a9a,0,3.6,1.5,{ns:true});
    for(let i=0;i<14;i++)BB(.4,.4,.04,0x8ab8d8,-7+i*1.1,4,1.52,{ns:true});
    for(const z of[-5,5]){const e=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,2.4,16),new THREE.MeshLambertMaterial({color:0xc8c8d0}));e.rotation.z=PI/2;e.position.set(1,2.1,z);P.add(e)}
    canvasPlane(4,.6,400,60,(c,w,h)=>{c.fillStyle='#f4f4f6';c.fillRect(0,0,w,h);c.fillStyle='#2a4a9a';c.font="bold 40px 'Malgun Gothic',sans-serif";c.fillText('대한민국 정부 전세기',10,46)},P,2,4.7,1.53);
    /* 트랩 + 내려오는 교민 */
    const TRX=4.6;for(let i=0;i<10;i++)B(1.6,.12,.5,0xc8c8d0,TRX,.25+i*.27,-4.3+i*-.0+(-i*.0),{ns:true});
    {const g=new THREE.Group();g.position.set(TRX,0,-3);k.root.add(g);const s=Bx(g);s(1.8,.1,3.6,0xb8b8c0,0,1.4,-.6).rotation.x=-.75;s(.06,1,3.6,0x8a8a92,-.9,1.9,-.6,{ns:true}).rotation.x=-.75;s(.06,1,3.6,0x8a8a92,.9,1.9,-.6,{ns:true}).rotation.x=-.75;s(1.8,2.4,1.2,0xe8e8ee,0,1.2,1.4)}
    const walkers=[];for(let i=0;i<6;i++)walkers.push(k.walk([[TRX,-4.6],[TRX,-.4],[TRX-2.4,1.6],[-1.6,3],[-6,3.4]],1+(i%3)*.15,i*1.4,i%2===0,25+i*8,GKOUT([0xe8e0d0,0x6a8ab8,0xc87a5a,0x3a6a4a,0xf4f4f6,0x8a6a9a][i],0x3a4256)));
    /* 환영 인파 + 태극기 + 현수막 */
    const crowd=[];for(let i=0;i<22;i++)crowd.push({x:-12+(i%11)*1.1,z:6.6+Math.floor(i/11)*1,yaw:PI,top:[0xf4f4f6,0xff8ab8,0x2a5ad8,0xffb400,0x3a8a5a][i%5],bottom:[0x3a4256,0x2a2a2a][i%2],ph:i*.5});PEOPLE(k,crowd,{anim:'cheer'});
    for(let i=0;i<8;i++){B(.03,.7,.03,0xd8c8a8,-11.6+i*1.4,1.9,6.4,{ns:true});canvasPlane(.5,.34,60,40,KR,k.root,-11.35+i*1.4,2.2,6.4)}
    k.sign('어서 오세요, 무사 귀환을 환영합니다',-6.5,3.6,6.2,7,.8,'#f4f0e8','#c8302a',40);B(.1,3.6,.1,0x8a8a92,-10,1.8,6.2,{ns:true});B(.1,3.6,.1,0x8a8a92,-3,1.8,6.2,{ns:true});
    /* 담요 나눠 주는 직원 · 구급차 · 버스 */
    k.npc(.2,1.6,PI*.4,'wave',false,34,SUIT(0x2a3a5a,0x2a4a9a));k.npc(3.4,3.4,-PI*.4,'idle',true,30,GKOUT(0xf4f4f6,0x2a2a3a,{jacket:0xe8a020}));
    for(let i=0;i<4;i++)B(.5,.3,.4,[0xd84a4a,0x4a8ad8,0xf4b020,0x3a8a5a][i],1+i*.6,.15,2.4,{ns:true});
    {const g=new THREE.Group();g.position.set(11,0,2);g.rotation.y=-.3;k.root.add(g);const s=Bx(g);s(2.4,2,5,0xf4f4f6,0,1.2,0);s(2.42,.3,5.02,0xd83a3a,0,1.2,0,{ns:true});G(k,.4,.15,.3,0xff3a3a,11,2.3,2)}
    {const g=new THREE.Group();g.position.set(13,0,-4);g.rotation.y=-.2;k.root.add(g);const s=Bx(g);s(2.6,2.8,9,0x2a5a9a,0,1.6,0);for(let i=0;i<6;i++)s(.04,.8,1,0x8ab8d8,1.32,2.1,-3.4+i*1.35,{ns:true})}
    GCONF(k,{n:60,x:-6,w:12,z:5,d:3,h:6,pal:[0xc8302a,0x2a4a9a,0xffffff]});
    GFIN(k)});

  /* ======================= 회계·세무사 ======================= */
  /* 2단계: 창고 재고 실사 — 높은 랙, 바코드 스캐너, 실사표, 지게차 */
  W(()=>{const k=init(GK('acc_inventory',26,18,8,0x8a8a8a,0xd8d4c8,0x6a6a70,'concrete',{pos:[10,6.4,12],look:[-1,2,-3]},{hemi:.95,sun:.45},0xd8d4c8,{x:.6,y:0,z:1.4,yaw:PI*.85}));const{B,M,zb}=k;
    /* 랙 3열 */
    const BOX=[0xc89a5a,0xb08a4a,0xd8b070,0xa87a4a];const tags=[];
    for(let r=0;r<3;r++){const z=-6+r*3.2;for(const x of[-9,9])B(.12,6,.12,0x2a5aa8,x*.95,3,z,{ns:true});for(let l=0;l<4;l++){B(18,.1,1.2,0xe87a2a,0,.3+l*1.6,z);for(let i=0;i<10;i++){const h=.6+((i+l+r)%3)*.2;B(1.3,h,1,BOX[(i+l*3+r)%4],-7.8+i*1.75,.35+l*1.6+h/2,z);if((i+l+r)%3===0)tags.push(G(k,.25,.12,.02,0xffd447,-7.8+i*1.75,.55+l*1.6,z+.51))}}}
    /* 실사 테이블: 실사표 · 장부 대조 노트북 */
    B(2.2,.08,1,0xe8e4dc,2.6,.78,2.6);for(const [dx,dz] of[[-1,-.4],[1,-.4],[-1,.4],[1,.4]])B(.07,.76,.07,0x6a6a72,2.6+dx,.38,2.6+dz,{ns:true});
    k.papers(2.1,.82,2.6,4);k.mon(3.1,1.1,2.4,0x8affb0);
    canvasPlane(.6,.8,120,160,(c,w,h)=>{c.fillStyle='#fafaf4';c.fillRect(0,0,w,h);c.fillStyle='#14141a';c.font="bold 13px 'Malgun Gothic',sans-serif";c.fillText('재고 실사표',8,18);for(let i=0;i<9;i++){c.fillStyle='#8a8a8a';c.fillRect(8,30+i*14,w-16,1);c.fillStyle=i%4===2?'#d83a3a':'#2a8a4a';c.fillText(i%4===2?'✗':'✓',w-22,42+i*14)}},k.root,2.1,.86,2.6);last(k).rotation.x=-PI/2;
    /* 스캐너 빛 (빨간 선이 박스를 훑는다) */
    const beam=G(k,.02,.02,1.6,0xff2a2a,.6,1.3,.4);
    /* 지게차 + 팔레트 + 출입문 */
    {const f=new THREE.Group();f.position.set(-5,0,4.2);f.rotation.y=PI*.6;k.root.add(f);const s=Bx(f);s(1.2,.8,2,0xf4b020,0,.6,0);s(1,.9,.9,0x2a2a32,0,1.45,.3);s(.1,2.4,.1,0x3a3a42,-.4,1.2,-1.1,{ns:true});s(.1,2.4,.1,0x3a3a42,.4,1.2,-1.1,{ns:true});s(1.1,.06,1,0x8a8a92,0,.25,-1.6,{ns:true});s(1,.8,.9,0xc89a5a,0,.7,-1.6);k.ticks.push(T=>{f.position.x=-5+Math.sin(T*.4)*2})}
    B(5,5.6,.2,0x9aa0a8,8,2.8,zb+.12,{ns:true});for(let i=0;i<10;i++)B(5,.04,.22,0x7a8088,8,.4+i*.56,zb+.15,{ns:true});
    k.npc(-1.6,2.8,PI*.7,'idle',true,46,GKOUT(0x3a4a6a,0x2a2a3a,{cap:0xf4b020}));   // 창고 책임자
    k.npc(3.8,1.6,-PI*.3,'readst',false,27,SUIT(0x3a3a46,0x2a4a9a));                  // 같은 팀 회계사
    k.sign('기말 재고 실사 · 12월 31일',-4,6.6,zb+.1,5,.6,'#14141a','#ffd447',30);
    k.ticks.push(T=>{beam.position.x=-.4+Math.sin(T*1.4)*1.2;beam.position.y=1+Math.abs(Math.sin(T*.7))*2.4;tags.forEach((t,i)=>{t.visible=Math.sin(T*2+i)>-.6})});GFIN(k)});

  /* 2~3단계: 5월 종합소득세 신고 시즌 — 책상마다 영수증 산, 마감 달력, 쏟아지는 전화 */
  W(()=>{const k=init(GK('acc_season',18,13,4.4,0x8a7a6a,0xf0ece0,0xc8c0b0,'wood',{pos:[7,4.6,8.6],look:[-.6,1.4,-2]},{hemi:.95,sun:.5},0xf0ece0,{x:-.4,y:0,z:-.9,yaw:PI}));const{B,M,zb}=k;
    /* 거대한 마감 달력 */
    canvasPlane(3.2,2.4,320,240,(c,w,h)=>{c.fillStyle='#fafaf4';c.fillRect(0,0,w,h);c.fillStyle='#c8302a';c.fillRect(0,0,w,46);c.fillStyle='#fff';c.font="bold 32px 'Malgun Gothic',sans-serif";c.fillText('5월',14,34);
      for(let d=1;d<=31;d++){const x=14+((d+2)%7)*42,y=70+Math.floor((d+2)/7)*34;c.fillStyle=d<27?'#b8b8b8':'#14141a';c.font="bold 18px sans-serif";c.fillText(d,x,y);if(d<27){c.strokeStyle='#c8302a';c.lineWidth=2;c.beginPath();c.moveTo(x-4,y-14);c.lineTo(x+18,y+4);c.stroke()}}
      c.strokeStyle='#c8302a';c.lineWidth=4;c.beginPath();c.arc(14+((31+2)%7)*42+10,70+Math.floor(33/7)*34-6,18,0,PI*2);c.stroke()},k.root,-5.6,2.6,zb+.06);
    k.sign('종합소득세 신고 마감 D-4',2.4,3.6,zb+.08,4.4,.5,'#fafaf4','#c8302a',30);
    /* 책상 줄 + 영수증 산 */
    const piles=[];for(let r=0;r<2;r++)for(let i=0;i<3;i++){const x=-4.6+i*4.6,z=-1.6+r*3;if(r===0&&i===1)continue;k.desk(x,z,2.4,1,0xd8c8a8,true);k.chair(x,z+.8,0x4a4a56);
      for(let j=0;j<3;j++){const p=k.M(new THREE.ConeGeometry(.35+j*.05,.5+j*.2,8),0xf4f0e4,x-.6+j*.5,.82+(.25+j*.1),z+.1);piles.push(p)}}
    /* 내 자리: 영수증 산이 가장 높다 + 계산기 + 박스 */
    const DX=-.4,DZ=-2;k.desk(DX,DZ,2.6,1.1,0xd8c8a8,true);k.chair(DX,DZ+.9,0x3a3a46);
    for(let j=0;j<4;j++)piles.push(k.M(new THREE.ConeGeometry(.42,.9+j*.15,8),0xf8f4e8,DX-1+j*.6,.82+(.45+j*.07),DZ-.05));
    B(.24,.03,.32,0x2a2a32,DX+.9,.83,DZ+.3,{ns:true});for(let i=0;i<5;i++)B(.5,.4,.4,0xc89a5a,-7.6,.2+i*.42,-3.6+(i%2)*.1);
    k.sign('2024 영수증',-7.6,2.4,-3.35,.9,.22,'#14141a','#f4f0e8',16);
    /* 날아다니는 영수증 · 울리는 전화 */
    const flying=[];for(let i=0;i<14;i++){const m=B(.16,.01,.3,0xfafaf4,0,0,0,{ns:true});flying.push({m,i})}
    const phones=[];for(const [x,z] of[[-4.6,-1.6],[4.2,-1.6],[0,1.4]]){B(.2,.08,.26,0x2a2a32,x+.8,.86,z+.25,{ns:true});phones.push(G(k,.08,.04,.08,0xff3a3a,x+.8,.93,z+.25))}
    k.npc(-4.6,-.8,PI,'typing',false,29,SUIT(0x4a4a56,0x2a4a9a));k.npc(4.6,-.8,PI,'typing',true,35,SUIT(0x3a3a46,0x8a2a3a));
    k.npc(2.2,-.4,-PI*.7,'idle',false,58,GKOUT(0xd8a8c8,0x4a4a56));   // 서류 봉투 든 의뢰인
    B(.4,.3,.08,0xd8c8a0,2.4,1,-.15,{ns:true});
    k.ticks.push(T=>{flying.forEach(f=>{const u=(T*.25+f.i/14)%1;f.m.position.set(-6+u*12,1.2+Math.sin(u*PI)*2.4+(f.i%3)*.3,-3+(f.i%5)*1.4);f.m.rotation.set(T*2+f.i,T+f.i,0)});phones.forEach((p,i)=>{p.visible=Math.sin(T*10+i*2)>0&&Math.sin(T*.8+i)>0})});GFIN(k)});

  /* 3~4단계: 분식회계 추적실 — 빨간 실로 엮은 증거 보드, 장부 확대 화면, 파쇄 문서 복원 */
  W(()=>{const k=init(GK('acc_forensic',16,12,4.4,0x2a2a32,0x4a4a56,0x1a1a22,'wood',{pos:[6.4,4.4,8],look:[-.8,1.8,-2.6]},{hemi:.5,sun:.2},0x1a1a22,{x:-.8,y:0,z:-2.3,yaw:PI}));const{B,M,zb}=k;
    /* 코르크 증거 보드 + 빨간 실 */
    B(9,3.4,.1,0xb8865a,-1,2.4,zb+.08);const pins=[];
    const notes=[['A사 매출',-4.6,3.4],['유령 거래처',-2.6,1.4],['B은행 대출',-.2,3.6],['대표 계좌',2,2],['페이퍼컴퍼니',-4,1.6],['선급금',.6,1],['해외 송금',2.8,3.4],['감사의견?',-1.6,3]];
    notes.forEach(([t,x,y],i)=>{canvasPlane(1.2,.7,120,70,(c,w,h)=>{c.fillStyle=['#fafaf4','#ffe27a','#ffd0d0','#d0e8ff'][i%4];c.fillRect(0,0,w,h);c.fillStyle='#14141a';c.font="bold 17px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText(t,w/2,30);c.fillStyle='#8a8a8a';c.fillRect(14,44,w-28,2);c.fillRect(14,54,w-40,2)},k.root,x,y,zb+.15);pins.push([x,y+.3])});
    const red=new THREE.LineBasicMaterial({color:0xff2a2a});for(const [a,b] of[[0,1],[1,3],[3,6],[0,4],[4,3],[2,3],[5,3],[7,0],[7,2]]){const g=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(pins[a][0],pins[a][1],zb+.2),new THREE.Vector3(pins[b][0],pins[b][1],zb+.2)]);k.root.add(new THREE.Line(g,red))}
    pins.forEach(([x,y])=>SPH(k,.05,0xff2a2a,x,y,zb+.2));
    /* 프로젝터: 장부 숫자가 확대되며 이상한 칸이 빨갛게 빛난다 */
    const st={t:0};canvasPlane(4,2.6,400,260,(c,w,h)=>{c.fillStyle='#0a0a10';c.fillRect(0,0,w,h);c.font="15px monospace";const bad=Math.floor(st.t)%12;
      for(let r=0;r<12;r++){const y=24+r*19;if(r===bad){c.fillStyle='rgba(255,40,40,.35)';c.fillRect(6,y-14,w-12,18)}c.fillStyle=r===bad?'#ff6a6a':'#8affb0';c.fillText(`20${14+r}-0${1+r%9}  거래처${(r*7)%13}  ${((r*7919)%900000+100000).toLocaleString()}  ${r===bad?'불일치':'일치'}`,12,y)}},k.root,7.9,2.4,-1,-PI/2);const scr=CPS[CPS.length-1];
    /* 파쇄 문서 복원 테이블 */
    const TX=-.8,TZ=-3.2;B(3,.08,1.3,0x3a3a46,TX,.78,TZ);for(const [dx,dz] of[[-1.4,-.55],[1.4,-.55],[-1.4,.55],[1.4,.55]])B(.07,.76,.07,0x2a2a32,TX+dx,.38,TZ+dz,{ns:true});
    const strips=[];for(let i=0;i<22;i++){const s=B(.04,.01,.6,0xf4f0e4,TX-1+i*.09,.83,TZ+((i*7)%5)*.05,{ns:true});s.rotation.y=((i*13)%9-4)*.12;strips.push({s,i})}
    k.lamp(TX,1.8,TZ,0xfff0c8,1.4,4);B(.04,.8,.04,0x2a2a32,TX+1.3,1.2,TZ-.5,{ns:true});k.M(new THREE.ConeGeometry(.22,.26,14),0x14141a,TX+1.1,1.6,TZ-.4);
    /* 서류 상자 · 압수 PC · 팀원 */
    for(let i=0;i<6;i++)B(.6,.42,.42,0xc8b890,-6.6+(i%2)*.65,.21+Math.floor(i/2)*.44,-1);k.sign('증거 · 2번 박스',-6.3,1.6,-.78,1,.2,'#14141a','#f4f0e8',14);
    k.mon(-5.8,1.1,1.4,0x6ad0ff);k.desk(-5.8,1.6,1.6,.8,0x2a2a32,false);
    k.npc(2.6,-1.4,-PI*.75,'idle',true,44,SUIT(0x2a2a32,0x5a2a2a));k.npc(-5.8,2.4,PI,'typing',false,32,SUIT(0x3a3a46,0x2a2a32));
    k.sign('포렌식 회계팀 · 출입 통제',3.6,4,zb+.1,3.6,.42,'#ff6a6a','#14141a',24);
    k.ticks.push(T=>{st.t=T*.8;if(Math.floor(T*4)%2===0)scr.run();strips.forEach(({s,i})=>{const u=Math.min(1,((T*.08)%1.2));s.rotation.y=((i*13)%9-4)*.12*(1-u);s.position.z=TZ+((i*7)%5)*.05*(1-u)})});GFIN(k)});

  /* 4~5단계: 세무조사 대응 — 조사관들이 상자를 들고 들어오고, 회의실에서 소명 자료를 펼친다 */
  W(()=>{const k=init(GK('acc_taxaudit',20,14,4.6,0x5a5a62,0xe8e4dc,0x3a3a42,'wood',{pos:[8,4.8,9.6],look:[-.6,1.4,-2.4]},{hemi:.95,sun:.5},0xe8e4dc,{x:-2.2,y:0,z:-.6,yaw:PI*.5}));const{B,M,zb}=k;
    /* 긴 회의 테이블: 한쪽은 조사관, 한쪽은 나와 회사 측 */
    const TZ=-1.4;B(7,.1,1.8,0x4a3a2a,0,.78,TZ);for(const [dx,dz] of[[-3.2,-.7],[3.2,-.7],[-3.2,.7],[3.2,.7]])B(.1,.76,.1,0x2a2a2a,dx,.38,TZ+dz,{ns:true});
    for(let i=0;i<3;i++){k.chair(-1.6+i*1.8,TZ-1.2,0x2a2a32);k.npc(-1.6+i*1.8,TZ-1.2,0,'sit',i!==1,42+i*5,SUIT([0x2a2a3a,0x3a3a46,0x2a2a32][i],0x2a2a3a))}
    for(let i=0;i<2;i++){k.chair(.2+i*1.8,TZ+1.2,0x5a4a3a);k.npc(.2+i*1.8,TZ+1.2,PI,'sit',i===0,50-i*15,SUIT(0x4a4a56,0x8a2a3a))}
    /* 소명 자료 바인더 + 노트북 */
    for(let i=0;i<8;i++){const b=B(.08,.36,.3,[0x2a4a9a,0xc8302a,0x2a8a4a,0xe8a020][i%4],-2.6+i*.12,1.0,TZ+.4);b.rotation.z=.08}
    k.papers(1,.82,TZ,5);k.papers(-1.2,.82,TZ-.3,3,0xfaf0d8);B(.5,.03,.36,0xc8c8cc,2.4,.84,TZ+.3,{ns:true});
    k.sign('세무조사 기간 · 협조 부탁드립니다',0,3.6,zb+.1,5.6,.5,'#f4f0e8','#2a3a5a',28);
    /* 들어오는 조사관들 (상자를 들고 걷는다) */
    for(let i=0;i<3;i++)k.walk([[8,2.6],[3,2.6],[3,4],[8,4]],.9,i*2.5,i!==2,38+i*4,SUIT(0x2a2a32,0x14141a));
    const boxes=[];for(let i=0;i<9;i++)boxes.push(B(.6,.42,.42,0xc8b890,6.6+(i%3)*.65,.21+Math.floor(i/3)*.44,-4.4));
    k.sign('국세청',7.25,1.6,-4.18,.9,.22,'#f4f0e8','#2a3a5a',16);
    /* 유리 벽 너머 사무실 · 시계 · 물병 */
    for(let i=0;i<4;i++)B(.06,3.6,.06,0x8a8a92,-8.6+i*1.4,1.8,3.4,{ns:true});k.M(new THREE.BoxGeometry(4.2,3.4,.04),0xa8d8f8,-6.5,1.7,3.4,0,.25);
    for(let i=0;i<5;i++){CYL(k,.05,.05,.24,0xa8d8f8,-2.8+i*1.4,.95,TZ,0);}
    canvasPlane(.6,.6,100,100,(c,w,h)=>{c.fillStyle='#f4f4f6';c.beginPath();c.arc(w/2,h/2,46,0,PI*2);c.fill();c.strokeStyle='#14141a';c.lineWidth=4;c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2+22,h/2+10);c.stroke();c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2,h/2-34);c.stroke()},k.root,-6,3.6,zb+.08);
    k.plant(9,zb+.8,1);
    GFIN(k)});

  /* 5단계: 납세자의 날 훈장 — 단상 위 훈장 수여, 금색 장식, 박수 치는 하객 */
  W(()=>{const k=init(GK('acc_award',24,18,7,0x2a3a6a,0xf0ece0,0xc8a860,'wood',{pos:[0,5,12.4],look:[0,2.4,-3]},{hemi:1,sun:.5},0xf0ece0,{x:.9,y:.6,z:-3.6,yaw:-PI*.12}));const{B,M,zb}=k;
    /* 무대 + 백드롭 */
    B(12,.6,5,0x6a1a22,0,.3,-4);B(12.2,.05,5.2,0xc8a860,0,.62,-4,{ns:true});
    canvasPlane(14,4.4,1400,440,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a2a5a');g.addColorStop(1,'#2a4a8a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#e8c860';c.textAlign='center';c.font="bold 96px 'Malgun Gothic',sans-serif";c.fillText('제58회 납세자의 날',w/2,170);c.font="bold 56px 'Malgun Gothic',sans-serif";c.fillStyle='#f4f0e8';c.fillText('성실 신고 문화를 이끈 공로 · 훈장 수여식',w/2,270);
      for(let i=0;i<40;i++){c.fillStyle='rgba(232,200,96,.5)';c.beginPath();c.arc((i*137)%w,(i*71)%h,3+(i%3),0,PI*2);c.fill()}},k.root,0,3.6,zb+.06);
    /* 시상자 · 훈장 쟁반 · 꽃다발 */
    k.npc(-.9,-3.6,PI*.12,'idle',true,60,SUIT(0x14141a,0x2a4a9a));
    B(.6,.04,.4,0x6a1a22,-1.6,1.6,-3.6,{ns:true});const medal=SPH(k,.1,0xe8c860,-1.6,1.68,-3.6,0x4a3a00);
    for(let i=0;i<6;i++)SPH(k,.12,[0xff8ab8,0xfff0f0,0xffd447][i%3],1.9+(i%3)*.14,1.5+Math.floor(i/3)*.14,-3.4,0x2a1a1a);
    /* 연단 · 꽃 장식 · 태극기 */
    B(.9,1.2,.6,0x4a3a2a,-4.6,1.2,-3.4);k.sign('국세청',-4.6,1.4,-3.09,.7,.2,'#e8c860','#4a3a2a',14);
    for(let i=0;i<10;i++)SPH(k,.3,[0xffffff,0xff8ab8,0xffd447][i%3],-5.6+i*1.25,.9,-1.6,0x2a1a1a);
    flagPole(k,5.4,-5.4,KR,3);
    /* 객석 + 박수 */
    const seats=[];for(let r=0;r<3;r++)for(let i=0;i<10;i++)seats.push({x:-6.3+i*1.4,z:1.6+r*1.5,yaw:PI,top:[0x2a2a3a,0x3a3a46,0xf4f4f6,0x6a2a3a][(i+r)%4],bottom:0x2a2a32,ph:i*.3+r});
    PEOPLE(k,seats,{anim:'cheer'});
    /* 조명 · 꽃가루 */
    for(const x of[-5,5]){B(.3,.3,.3,0x14141a,x,6.4,0,{ns:true});k.lamp(x,6,-2,0xfff0c8,.8,10)}
    GCONF(k,{n:80,x:0,w:10,z:-3,d:4,h:6,pal:[0xe8c860,0xffffff,0xff8ab8]});
    k.ticks.push(T=>{medal.rotation.y=T*2});GFIN(k)});

  /* ======================= 금융인 ======================= */
  /* 1단계: 은행 금고 시재 점검 — 둥근 금고문, 지폐 계수기, 띠지 묶음 */
  W(()=>{const k=init(GK('fin_vault',16,12,4.4,0x6a6a72,0xc8c8cc,0x4a4a52,'stone',{pos:[6.4,4.2,8],look:[-.8,1.6,-2.4]},{hemi:.9,sun:.4},0xc8c8cc,{x:.4,y:0,z:-.2,yaw:PI}));const{B,M,zb}=k;
    /* 거대한 원형 금고문 (열려 있음) */
    const door=new THREE.Group();door.position.set(-3.6,2,zb+.4);k.root.add(door);
    {const d=new THREE.Mesh(new THREE.CylinderGeometry(1.8,1.8,.5,40),new THREE.MeshLambertMaterial({color:0xb8b8c0}));d.rotation.x=PI/2;door.add(d);
     const h=new THREE.Mesh(new THREE.TorusGeometry(.6,.06,8,24),new THREE.MeshLambertMaterial({color:0x8a8a92}));h.position.z=.3;door.add(h);for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(.06,1.2,.06),new THREE.MeshLambertMaterial({color:0x8a8a92}));s.position.z=.3;s.rotation.z=i*PI/4;door.add(s)}
     for(let i=0;i<12;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.3,10),new THREE.MeshLambertMaterial({color:0xd8d8e0}));b.rotation.z=PI/2;b.position.set(Math.cos(i*PI/6)*1.55,Math.sin(i*PI/6)*1.55,.1);door.add(b)}}
    B(4.4,4.2,.3,0x5a5a62,-3.6,2.1,zb+.05);CYL(k,1.9,1.9,.2,0x14141a,-3.6,2,zb+.22).rotation.x=PI/2;
    /* 금고 안 선반: 띠지 묶은 지폐 */
    for(let r=0;r<3;r++){B(4,.06,.8,0x8a8a92,3.6,.6+r*1,zb+.5);for(let i=0;i<12;i++){const c=[0x7aa87a,0xd8c890,0x6a8ac8][(i+r)%3];B(.28,.12+((i*3+r)%3)*.08,.6,c,1.95+i*.3,.72+r*1+((i*3+r)%3)*.04,zb+.5);B(.29,.03,.61,0xf4f4f6,1.95+i*.3,.72+r*1,zb+.5,{ns:true})}}
    /* 시재 테이블: 지폐 계수기 + 날리는 지폐 */
    const TX=.4,TZ=-1.4;B(2.8,.08,1.1,0xe8e8ec,TX,.78,TZ);for(const [dx,dz] of[[-1.3,-.45],[1.3,-.45],[-1.3,.45],[1.3,.45]])B(.07,.76,.07,0x6a6a72,TX+dx,.38,TZ+dz,{ns:true});
    B(.5,.3,.4,0x3a3a46,TX-.6,.97,TZ-.1);G(k,.3,.08,.02,0x7affb0,TX-.6,1.05,TZ+.11);
    const notes=[];for(let i=0;i<8;i++)notes.push(B(.3,.01,.16,0x7aa87a,TX-.6,1.1,TZ-.1,{ns:true}));
    for(let i=0;i<5;i++)B(.3,.08+i*.02,.16,0x7aa87a,TX+.3+i*.2,.86,TZ+.1,{ns:true});
    canvasPlane(.5,.7,100,140,(c,w,h)=>{c.fillStyle='#fafaf4';c.fillRect(0,0,w,h);c.fillStyle='#14141a';c.font="bold 13px 'Malgun Gothic',sans-serif";c.fillText('시재 점검표',8,18);for(let i=0;i<7;i++){c.fillStyle='#8a8a8a';c.fillRect(8,30+i*14,w-16,1)}c.fillStyle='#c8302a';c.fillText('차액 0원',10,h-12)},k.root,TX+.9,.83,TZ-.2);last(k).rotation.x=-PI/2;
    /* CCTV · 철창 · 선배 행원 */
    B(.3,.2,.3,0xe8e8ec,6.6,3.9,zb+.3,{ns:true});const red=G(k,.05,.05,.05,0xff2a2a,6.6,3.85,zb+.46);
    for(let i=0;i<10;i++)B(.06,3.8,.06,0x8a8a92,5.2+i*.3,1.9,1.8,{ns:true});
    k.npc(2.2,-1.6,-PI*.6,'idle',false,41,SUIT(0x2a3a5a,0x2a4a9a));
    k.sign('금고 · 2인 1조 출입',-3.6,4.2,zb+.25,2.6,.3,'#ffd447','#14141a',20);
    k.lamp(TX,2.6,TZ,0xfff4e0,.9,6);
    k.ticks.push(T=>{notes.forEach((n,i)=>{const u=(T*2+i/8)%1;n.position.set(TX-.6+u*.6,1.1+Math.sin(u*PI)*.25,TZ-.1);n.rotation.z=u*.6});red.visible=Math.sin(T*3)>0});GFIN(k)});

  /* 2단계: 애널리스트 기업 탐방 — 안전모 쓰고 공장 생산 라인을 돌며 IR 담당자의 설명을 듣는다 */
  W(()=>{const k=init(GK('fin_factory',30,20,9,0x7a7a80,0xd8dce0,0x5a5a62,'concrete',{pos:[11,7,13.6],look:[-1,2.2,-3]},{hemi:1,sun:.5},0xd8dce0,{x:2.6,y:0,z:2.4,yaw:-PI*.7}));const{B,M,zb}=k;
    /* 컨베이어 라인 2줄 + 로봇 팔 + 배터리 셀 */
    const cells=[],arms=[];
    for(const z of[-5,-1.4]){B(22,.9,1.2,0x4a4a52,-1,.45,z);B(22,.06,1.1,0x2a2a32,-1,.93,z,{ns:true});
      for(let i=0;i<16;i++)cells.push({m:CYL(k,.16,.16,.5,0x2a8ad8,0,1.2,z),i,z});
      for(let i=0;i<4;i++){const g=new THREE.Group();g.position.set(-8+i*5,0,z-1.1);k.root.add(g);const s=Bx(g);s(.6,.4,.6,0xf4b020,0,.2,0);const a=new THREE.Group();a.position.y=.4;g.add(a);const sa=Bx(a);sa(.2,1.6,.2,0xf4b020,0,.8,0);const b=new THREE.Group();b.position.y=1.6;a.add(b);Bx(b)(.16,1.1,.16,0xf4b020,0,.55,0);b.rotation.x=1.1;arms.push({a,b,i})}}
    /* 천장 크레인 · 안전선 */
    B(26,.4,.4,0xf4b020,0,7.6,-3);B(26,.4,.4,0xf4b020,0,7.6,3);const crane=B(1,.6,6.4,0xe87a2a,0,7.2,0);
    for(let i=0;i<10;i++)B(1.4,.02,.2,i%2?0x14141a:0xffd447,-12+i*1.4,.02,1,{ns:true});
    /* 견학단: 안전모 쓴 애널리스트들 + IR 담당자 */
    const visit=[];for(let i=0;i<6;i++)visit.push({x:4+i*.9,z:3.4+(i%2)*.7,yaw:-PI/2-(i%3)*.2,top:[0x2a2a3a,0x3a3a46,0xf4f4f6][i%3],bottom:0x2a2a32,cap:0xf4f4f6,ph:i});PEOPLE(k,visit,{anim:'still'});
    k.npc(1,1.8,PI*.35,'wave',false,38,SUIT(0x2a4a7a,0x2a4a9a));     // IR 담당자
    k.npc(-6,1.6,PI*.8,'idle',true,33,GKOUT(0x5a7a9a,0x3a4a5a,{cap:0xf4f4f6}));
    /* 생산 현황판 */
    const st={t:0};canvasPlane(5,1.8,500,180,(c,w,h)=>{c.fillStyle='#0a1420';c.fillRect(0,0,w,h);c.fillStyle='#8affb0';c.font="bold 28px 'Malgun Gothic',sans-serif";c.fillText('오늘 생산량',20,40);c.fillStyle='#ffd447';c.font="bold 56px monospace";c.fillText((128400+Math.floor(st.t*37)).toLocaleString(),20,110);c.fillStyle='#8ab8ff';c.font="20px 'Malgun Gothic',sans-serif";c.fillText('수율 98.7%  ·  가동률 94%',20,160)},k.root,6,4.6,zb+.06);const board=CPS[CPS.length-1];
    k.sign('2차전지 3공장 · 투자자 견학',-4,5.8,zb+.08,6,.6,'#f4f0e8','#2a4a7a',34);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*3)%2===0)board.run();cells.forEach(c=>{c.m.position.x=-12+((T*1.6+c.i*1.4)%22)});arms.forEach(r=>{r.a.rotation.y=Math.sin(T*1.5+r.i)*.9;r.b.rotation.x=1+Math.sin(T*2+r.i)*.4});crane.position.x=Math.sin(T*.3)*9});GFIN(k)});

  /* 1~2단계: 증권가 출근길 — 빌딩 숲, 거대한 전광판 시세, 커피 들고 바삐 걷는 사람들 */
  W(()=>{const k=init(GK('fin_street',34,22,14,0x7a7a80,0xa8c8e8,0x5a5a62,'stone',{pos:[12,6,15],look:[-2,4,-4]},{hemi:1,sun:.7},0xa8c8e8,{x:1.6,y:0,z:2.6,yaw:-PI*.25}));const{B,M}=k;OPEN(k,'#7ab0e0','#e8f0f8');
    /* 빌딩 숲 */
    const BLD=[[-14,-8,6,26,0x6a7a8a],[-7,-9,6,32,0x4a5a6a],[1,-9,7,28,0x5a6a7a],[9,-8,6,22,0x7a8a9a],[15,-6,5,18,0x8a9aa8]];
    BLD.forEach(([x,z,w,h,c])=>{B(w,h,6,c,x,h/2,z);for(let r=0;r<Math.floor(h/1.6);r++)for(let i=0;i<Math.floor(w/1.1);i++)if((r+i)%4!==3)B(.7,.9,.04,0x9ac8e8,x-w/2+.8+i*1.1,1.2+r*1.6,z+3.02,{ns:true})});
    /* 거대 전광판 (시세가 흐른다) */
    B(15,4.4,.4,0x14141a,-3,9.4,-5.6);ticker(k,14.4,3.8,-3,9.4,-5.38,0,4);
    /* 지하철 입구 · 횡단보도 · 가로수 */
    B(4,.2,2.4,0x5a5a62,-12,2.6,1);B(.1,2.6,.1,0x5a5a62,-13.9,1.3,0,{ns:true});B(.1,2.6,.1,0x5a5a62,-10.1,1.3,0,{ns:true});k.sign('여의나루역 ⑤',-12,2.95,2.22,2.4,.4,'#f4f4f6','#3a6a2a',26);
    for(let i=0;i<8;i++)B(1,.02,3.6,0xf4f4f6,-4+i*1.6,.02,5.6,{ns:true});
    for(const x of[-15,-6,4,13]){CYL(k,.15,.2,3,0x6a4a2a,x,1.5,3.2);SPH(k,1.3,0x4a8a3a,x,3.6,3.2,0x0a2a0a)}
    /* 출근하는 사람들 (정장 · 커피) */
    const SU=[0x2a2a3a,0x3a3a46,0x2a3a5a,0x4a4a56];
    for(let i=0;i<10;i++){const z=1.4+(i%3)*1.2;k.walk(i%2?[[-16,z],[16,z]]:[[16,z+.6],[-16,z+.6]],1.2+(i%4)*.15,i*1.7,i%3!==0,26+i*3,SUIT(SU[i%4],[0x8a2a3a,0x2a4a9a,0x5a5a62][i%3]))}
    /* 커피 노점 · 신문 가판대 */
    B(2.4,1.2,1.2,0x8a5a3a,8,.6,3.4);B(2.6,.1,1.4,0xf4f0e8,8,2.4,3.4,{ns:true});B(.06,1.2,.06,0x5a5a62,7,1.8,3.4,{ns:true});B(.06,1.2,.06,0x5a5a62,9,1.8,3.4,{ns:true});k.sign('모닝 커피',8,1.2,4.02,1.6,.3,'#f4f0e8','#5a3a20',22);
    for(let i=0;i<4;i++)CYL(k,.07,.06,.18,0xffffff,7.4+i*.35,1.3,3.2);
    B(1.6,1.4,.8,0x2a4a7a,12,.7,4.2);k.sign('경제신문',12,1.5,4.62,1.2,.3,'#ffd447','#2a4a7a',20);
    GFIN(k)});

  /* 3~4단계: 폭락장 비상 대응 — 모든 화면이 파랗게 떨어지고, 경광등이 돌고, 전화가 쏟아진다 */
  W(()=>{const k=init(GK('fin_crash',22,15,5,0x2a2a32,0x3a3a46,0x1a1a22,'wood',{pos:[8.6,5.2,10.4],look:[-.8,1.8,-2.6]},{hemi:.5,sun:.2},0x1a1a22,{x:-.6,y:0,z:-.4,yaw:PI*.95}));const{B,M,zb}=k;
    /* 벽 전체 대형 차트 (계속 떨어진다) */
    const st={t:0};canvasPlane(14,3.6,1400,360,(c,w,h)=>{c.fillStyle='#08080c';c.fillRect(0,0,w,h);c.strokeStyle='#1a1a2a';for(let i=0;i<14;i++){c.beginPath();c.moveTo(i*100,0);c.lineTo(i*100,h);c.stroke()}
      c.strokeStyle='#4a8aff';c.lineWidth=5;c.beginPath();let y=60;for(let x=0;x<w;x+=10){y+=(Math.sin(x*.05+st.t)*6)+(x>w*.5?4:0.6);c.lineTo(x,Math.min(h-20,y))}c.stroke();
      c.fillStyle='#4a8aff';c.font="bold 72px 'Malgun Gothic',sans-serif";c.fillText('KOSPI ▼ 8.4%',w-560,100);c.fillStyle='#ff4a4a';c.font="bold 40px 'Malgun Gothic',sans-serif";if(Math.floor(st.t*2)%2===0)c.fillText('⚠ 서킷브레이커 발동',w-560,160)},k.root,0,3,zb+.06);const big=CPS[CPS.length-1];
    /* 트레이더 책상 줄: 모니터 3개씩 (파랗게 깜빡) */
    const mons=[];for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=-6+i*4,z=-1.6+r*3.2;if(r===0&&i===1)continue;B(3.2,.08,1,0x2a2a32,x,.78,z);for(let j=0;j<3;j++){B(.9,.55,.05,0x14141a,x-1+j*1,1.2,z-.3,{ns:true});mons.push(G(k,.82,.47,.02,0x2a5aff,x-1+j*1,1.2,z-.27))}k.chair(x,z+.8,0x22222a)}
    /* 내 자리 (가운데) */
    B(3.2,.08,1,0x2a2a32,-2,.78,-1.6);for(let j=0;j<3;j++){B(.9,.55,.05,0x14141a,-3+j,1.2,-1.9,{ns:true});mons.push(G(k,.82,.47,.02,0xff3a3a,-3+j,1.2,-1.87))}
    /* 경광등 */
    const beacons=[];for(const x of[-8,8]){CYL(k,.18,.2,.3,0x3a3a42,x,4.6,zb+.6);const l=k.lamp(x,4.4,zb+.8,0xff2a2a,1.4,9);beacons.push({l,m:G(k,.2,.2,.2,0xff2a2a,x,4.82,zb+.6)})}
    /* 수화기 들고 외치는 사람들 · 흩날리는 종이 */
    for(let i=0;i<4;i++)k.npc(-6+i*4,-.6+(i%2)*3.2,PI*(i%2?1.1:.9),i%2?'idle':'wave',i%2===0,30+i*4,SUIT([0x2a2a3a,0xf4f4f6,0x3a3a46,0x2a3a5a][i],0x8a2a3a));
    k.npc(2.2,-.4,-PI*.7,'idle',true,52,SUIT(0x14141a,0xc8302a));   // 본부장
    const papers=[];for(let i=0;i<18;i++)papers.push({m:B(.24,.01,.32,0xfafaf4,0,0,0,{ns:true}),i});
    k.sign('비상 대응 회의 · 전 직원 대기',-5.4,4.6,zb+.08,4.6,.4,'#ff6a6a','#14141a',24);
    k.ticks.push(T=>{st.t=T;if(Math.floor(T*4)%2===0)big.run();mons.forEach((m,i)=>{m.material.color.setHSL(.62,.9,.35+.15*Math.sin(T*6+i))});beacons.forEach((b,i)=>{const on=Math.sin(T*8+i*PI)>0;b.l.intensity=on?1.6:.1;b.m.visible=on});
      papers.forEach(p=>{const u=(T*.2+p.i/18)%1;p.m.position.set(-8+((p.i*37)%16),4-u*4,-3+((p.i*13)%7));p.m.rotation.set(T*3+p.i,T*2,p.i)})});GFIN(k)});

  /* 4~5단계: 설산 국제 금융 포럼 — 눈 덮인 산이 보이는 통나무 홀, 패널 토론 무대, 동시통역 부스 */
  W(()=>{const k=init(GK('fin_forum',26,18,8,0x5a3a2a,0xe8dcc8,0x6a4a32,'wood',{pos:[0,5.4,12.6],look:[0,2.8,-3]},{hemi:1,sun:.55},0xe8dcc8,{x:-1.1,y:.5,z:-4.2,yaw:PI*.1}));const{B,M,zb}=k;
    /* 통유리 너머 설산 */
    canvasPlane(20,5.4,1000,270,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a9ad8');g.addColorStop(1,'#d8e8f8');c.fillStyle=g;c.fillRect(0,0,w,h);
      for(const [x,hh,cl] of[[.15,.7,'#8a9ab0'],[.4,.95,'#7a8aa0'],[.65,.8,'#8a9ab0'],[.9,.65,'#9aa8b8']]){c.fillStyle=cl;c.beginPath();c.moveTo(w*(x-.2),h);c.lineTo(w*x,h*(1-hh));c.lineTo(w*(x+.2),h);c.fill();c.fillStyle='#fafcff';c.beginPath();c.moveTo(w*(x-.06),h*(1-hh*.7));c.lineTo(w*x,h*(1-hh));c.lineTo(w*(x+.06),h*(1-hh*.7));c.fill()}
      c.fillStyle='#2a5a3a';for(let i=0;i<40;i++){const x=(i*53)%w;c.beginPath();c.moveTo(x,h);c.lineTo(x+10,h-34-(i%4)*8);c.lineTo(x+20,h);c.fill()}},k.root,0,4.2,zb+.04);
    for(let i=0;i<8;i++)B(.2,5.8,.24,0x5a3a2a,-9.8+i*2.8,4.2,zb+.12,{ns:true});
    /* 무대 + 패널 의자 + 화면 */
    B(12,.5,4,0x3a2a22,0,.25,-4.2);B(12.1,.04,4.1,0x2a4a7a,0,.52,-4.2,{ns:true});
    for(let i=0;i<4;i++){const x=-3+i*2;if(i===1)continue;k.chair(x,-4.6,0xe8dcc8);k.npc(x,-4.6,0,'sit',i%2===0,48+i*4,SUIT([0x14141a,0x2a3a5a,0x3a3a46,0x4a2a2a][i],[0x8a2a3a,0x2a4a9a,0xe8a020,0x2a8a4a][i]))}
    k.chair(-1,-4.6,0xe8dcc8);
    B(.6,.6,.6,0xe8dcc8,0,.8,-4);CYL(k,.05,.05,.2,0xa8d8f8,0,1.2,-4,0);
    canvasPlane(6,1,600,100,(c,w,h)=>{c.fillStyle='#14243a';c.fillRect(0,0,w,h);c.fillStyle='#f4f0e8';c.textAlign='center';c.font="bold 28px 'Malgun Gothic',sans-serif";c.fillText('GLOBAL FINANCE FORUM · 아시아 금리의 미래',w/2,64)},k.root,0,1.15,-2.18);
    /* 동시통역 부스 */
    for(let i=0;i<3;i++){const x=-11+i*2.2;B(2,2,1.6,0x3a3a46,x,4.6,4.4);k.M(new THREE.BoxGeometry(1.8,1,.04),0xa8d8f8,x,4.9,3.58,0,.5);k.sign(['EN','中文','日本語'][i],x,5.7,3.58,.8,.24,'#f4f0e8','#2a4a7a',18)}
    B(7,.2,2,0x5a3a2a,-8.8,3.5,4.4);
    /* 청중 (헤드셋) · 벽난로 · 카메라 */
    const aud=[];for(let r=0;r<3;r++)for(let i=0;i<9;i++)aud.push({x:-5.6+i*1.4,z:1.4+r*1.4,yaw:PI,top:[0x2a2a3a,0x3a3a46,0xf4f4f6,0x6a4a3a][(i+r)%4],bottom:0x2a2a32,ph:i*.2+r});PEOPLE(k,aud,{anim:'still'});
    B(2.4,2.2,.8,0x8a7a6a,10.6,1.1,-3);B(1.4,1,.2,0x14141a,10.6,.8,-2.6,{ns:true});const fire=G(k,1,.5,.1,0xff8a2a,10.6,.6,-2.5);k.lamp(10.6,1,-2,0xff9a4a,1,6);
    B(.4,.3,.6,0x14141a,7,1.8,4,{ns:true});B(.1,1.6,.1,0x2a2a2a,7,.8,4,{ns:true});
    k.lamp(0,6,-2,0xfff0d8,1,12);
    k.ticks.push(T=>{fire.scale.y=.8+Math.abs(Math.sin(T*7))*.5});GFIN(k)});
})();
