/* ===== 진짜 동물처럼 보이는 반려동물: 강아지 · 고양이 · 햄스터 (몸통·목·머리·귀·꼬리·다리 관절 + 걷기/앉기/자기/놀기) =====
 * makeAnimal(kind,ci) → {g, tick(T,mode)}  앞쪽은 +z. mode: walk | idle | sit | sleep | play */
const PET_PAL={
  dog:[{b:0xc89a5a,belly:0xf0dcb0,ear:0x9a6a34,snout:0xe8cfa0,mark:0xb08040},{b:0xf0e6d0,belly:0xffffff,ear:0xc8a070,snout:0xffffff,mark:0xe0d0b0},{b:0x4a3a30,belly:0x6a5040,ear:0x2a2018,snout:0x8a6a50,mark:0x3a2a22}],
  cat:[{b:0xd8883a,belly:0xf6e0c0,ear:0xc8702a,snout:0xf6e0c0,mark:0xa8582a},{b:0x8a8a92,belly:0xdcdce0,ear:0x6a6a72,snout:0xdcdce0,mark:0x5a5a62},{b:0x2a2a2e,belly:0xf4f4f4,ear:0x1a1a1e,snout:0xf4f4f4,mark:0x1a1a1e}],
  hamster:[{b:0xd8a868,belly:0xf8ecd8,ear:0xe8b0a0,snout:0xf8ecd8,mark:0xb07a3a},{b:0xf4f0e8,belly:0xffffff,ear:0xf0b8b0,snout:0xffffff,mark:0xe0dccc},{b:0xa0a0a8,belly:0xe8e8ec,ear:0xd8a8a8,snout:0xe8e8ec,mark:0x7a7a82}]};
PET_PAL.rabbit=[{b:0xf4f0ea,belly:0xffffff,ear:0xf0b8b8,snout:0xffffff,mark:0xe8e0d0},{b:0x9a8672,belly:0xe8dcc8,ear:0xd8a8a0,snout:0xe8dcc8,mark:0x6a5a4a},{b:0xd8c0a0,belly:0xf6ecd8,ear:0xe8b0a8,snout:0xf6ecd8,mark:0xa88a62}];
function makeAnimal(kind,ci){
  const P=(PET_PAL[kind]||PET_PAL.dog)[ci||0]||PET_PAL.dog[0];
  const g=new THREE.Group(),inner=new THREE.Group();g.add(inner);
  const bx=(par,w,h,d,c,x,y,z)=>{const m=box(w,h,d,c,x,y,z,par,{ns:true});m.castShadow=true;return m};
  const grp=(par,x,y,z)=>{const q=new THREE.Group();q.position.set(x,y,z);par.add(q);return q};
  const A={g,inner,legs:[],kind};
  const ellD=(par,dx,dy,dz,c,x,y,z)=>{const m=meshIn(par,sphOf(.5),c,x,y,z,false);m.scale.set(dx,dy,dz);m.castShadow=true;return m};
  if(kind==='dog'){
    /* 진짜 강아지: 둥근 몸통·가슴·엉덩이, 주둥이가 튀어나온 머리, 축 처진 귀, 까만 코와 눈, 말려 올라간 꼬리, 굵은 다리와 발 */
    ellD(inner,.36,.34,.64,P.b,0,.62,0);ellD(inner,.38,.4,.34,P.b,0,.62,.22);ellD(inner,.37,.37,.36,P.b,0,.6,-.22);
    ellD(inner,.27,.12,.54,P.belly,0,.45,.02);ellD(inner,.3,.05,.42,P.mark,0,.8,-.06);ellD(inner,.2,.22,.12,P.belly,0,.58,.4);
    const neck=grp(inner,0,.78,.38);ellD(neck,.25,.3,.28,P.b,0,.04,.02);ellD(neck,.27,.06,.29,0xcc3a3a,0,-.07,.02);   // 목 + 목줄
    const head=A.head=grp(neck,0,.16,.16);
    ellD(head,.35,.31,.34,P.b,0,0,0);ellD(head,.2,.16,.26,P.snout,0,-.06,.22);ellD(head,.1,.075,.07,0x151515,0,-.01,.36);
    A.tongue=ellD(head,.13,.025,.14,0xff7a8a,0,-.14,.24);   // 혀
    for(const sx of[-1,1]){
      ellD(head,.07,.075,.035,0x1a1a1a,sx*.1,.06,.16);ellD(head,.022,.022,.02,0xffffff,sx*.09,.075,.18);
      ellD(head,.06,.03,.03,P.mark,sx*.1,.14,.14);
      const e=grp(head,sx*.17,.14,-.02);ellD(e,.1,.26,.15,P.ear,sx*.03,-.1,0);e.rotation.z=sx*.35;(A.ears=A.ears||[]).push(e)}
    const tail=A.tail=grp(inner,0,.76,-.46);let tp=tail;for(let i=0;i<3;i++){const sg=grp(tp,0,0,-.13);ellD(sg,.09,.09,.2,P.b,0,0,-.04);sg.rotation.x=-.3;tp=sg}tail.rotation.x=-.7;
    for(const [sx,sz,front] of[[-1,.28,1],[1,.28,1],[-1,-.28,0],[1,-.28,0]]){const l=grp(inner,sx*.15,.46,sz);ellD(l,.14,.3,.16,P.b,0,-.12,front?0:-.02);bx(l,.085,.2,.09,P.b,0,-.3,0);ellD(l,.12,.065,.17,P.belly,0,-.42,.03);A.legs.push({l,ph:(sx*sz>0)?0:Math.PI,front})}
  }else if(kind==='cat'){
    /* 진짜 고양이: 둥글고 길쭉한 몸, 넓적한 머리와 볼, 뾰족한 귀, 세로 눈동자, 가는 다리, 길게 말리는 꼬리 */
    const ell=(par,dx,dy,dz,c,x,y,z)=>{const m=meshIn(par,sphOf(.5),c,x,y,z,false);m.scale.set(dx,dy,dz);m.castShadow=true;return m};
    ell(inner,.27,.26,.62,P.b,0,.46,0);ell(inner,.28,.28,.3,P.b,0,.46,.2);ell(inner,.3,.3,.32,P.b,0,.44,-.2);   // 몸통 · 가슴 · 엉덩이
    ell(inner,.2,.12,.5,P.belly,0,.34,.02);ell(inner,.14,.2,.1,P.belly,0,.44,.34);   // 배 · 가슴 털
    for(let i=0;i<5;i++){const st=ell(inner,.25,.035,.06,P.mark,0,.585,-.26+i*.13);st.rotation.z=(i%2?.08:-.08)}   // 등 줄무늬
    ell(inner,.19,.2,.22,P.b,0,.54,.34);   // 목
    const head=A.head=grp(inner,0,.6,.46);
    ell(head,.3,.25,.26,P.b,0,0,0);   // 머리
    for(const sx of[-1,1])ell(head,.12,.1,.11,P.snout,sx*.075,-.05,.09);   // 볼
    ell(head,.11,.08,.09,P.snout,0,-.06,.13);   // 주둥이
    bx(head,.045,.03,.03,0xf08a98,0,-.025,.185);   // 코
    bx(head,.012,.04,.01,0x333,0,-.075,.18);   // 인중
    A.eyes=[];
    for(const sx of[-1,1]){
      const eye=ell(head,.065,.06,.03,0xd8c050,sx*.075,.035,.125);const pu=bx(head,.012,.05,.01,0x111,sx*.075,.035,.143);eye.userData.by=.06;pu.userData.by=1;A.eyes.push(eye,pu);
      const e=meshIn(head,coneOf(.075,.19,4),P.ear,sx*.095,.17,-.02,false);e.rotation.y=Math.PI/4;e.rotation.z=-sx*.12;(A.ears=A.ears||[]).push(e);
      const ei=meshIn(head,coneOf(.04,.12,4),0xf0a0a8,sx*.095,.15,.0,false);ei.rotation.y=Math.PI/4;ei.rotation.z=-sx*.12;
      for(const k of[-.035,0,.035])bx(head,.01,.008,.2,0xf6f6f6,sx*.14,-.05+k,.15).rotation.y=sx*(.25+k*5)}   // 수염
    A.tail=grp(inner,0,.5,-.4);let tp=A.tail;A.tailSeg=[];for(let i=0;i<6;i++){const sg=grp(tp,0,0,-.13);const w=.07-i*.006;bx(sg,w,w,.16,i>=5?P.mark:P.b,0,0,-.04);A.tailSeg.push(sg);tp=sg}A.tail.rotation.x=-.85;
    for(const [sx,sz,front] of[[-1,.24,1],[1,.24,1],[-1,-.22,0],[1,-.22,0]]){
      const l=grp(inner,sx*(front?.085:.12),front?.38:.4,sz);
      if(front){bx(l,.07,.3,.075,P.b,0,-.15,0);ell(l,.09,.05,.12,P.belly,0,-.32,.025)}
      else{ell(l,.11,.22,.2,P.b,0,-.04,-.02);bx(l,.06,.22,.065,P.b,0,-.22,.02);ell(l,.09,.05,.13,P.belly,0,-.34,.04)}
      A.legs.push({l,ph:(sx*sz>0)?0:Math.PI,front})}
  }else if(kind==='rabbit'){
    /* 진짜 토끼: 둥글고 통통한 몸, 큰 뒷다리, 솜뭉치 꼬리, 길게 선 귀(안쪽은 분홍), 동그란 볼과 코 */
    ellD(inner,.26,.26,.42,P.b,0,.3,0);ellD(inner,.22,.24,.22,P.b,0,.3,.14);ellD(inner,.32,.32,.32,P.b,0,.3,-.15);
    ellD(inner,.2,.1,.36,P.belly,0,.19,0);ellD(inner,.11,.11,.11,0xffffff,0,.33,-.32);
    const head=A.head=grp(inner,0,.4,.25);
    ellD(head,.22,.2,.24,P.b,0,0,0);for(const sx of[-1,1])ellD(head,.11,.09,.1,P.snout,sx*.06,-.045,.075);
    ellD(head,.05,.035,.035,0xf08a98,0,-.005,.125);ellD(head,.012,.04,.01,0x555,0,-.045,.12);
    A.eyes=[];for(const sx of[-1,1]){const e=ellD(head,.045,.055,.025,0x111111,sx*.075,.03,.09);e.userData.by=.055;A.eyes.push(e);ellD(head,.014,.014,.01,0xffffff,sx*.07,.045,.103);
      const ear=grp(head,sx*.05,.09,-.02);ellD(ear,.07,.32,.05,P.b,0,.14,0);ellD(ear,.04,.24,.02,P.ear,0,.14,.022);ear.rotation.z=-sx*.12;ear.rotation.x=-.12;(A.ears=A.ears||[]).push(ear);
      for(const k of[-.03,.03]){const w=box(.14,.004,.004,0xeeeeee,sx*.1,-.04+k,.1,head,{ns:true});w.rotation.y=sx*.25}}
    A.tail=grp(inner,0,.33,-.32);
    for(const [sx,sz,front] of[[-1,.12,1],[1,.12,1],[-1,-.14,0],[1,-.14,0]]){const l=grp(inner,sx*(front?.06:.11),.24,sz);
      if(front){bx(l,.045,.18,.05,P.b,0,-.09,0);ellD(l,.06,.03,.08,P.belly,0,-.19,.02)}
      else{ellD(l,.1,.18,.22,P.b,0,-.05,0);ellD(l,.07,.03,.2,P.belly,0,-.2,.05)}
      A.legs.push({l,ph:0,front})}
  }else{   // 햄스터
    const body=meshIn(inner,sphOf(.2),P.b,0,.22,0,false);body.scale.set(1,.9,1.25);const belly=meshIn(inner,sphOf(.15),P.belly,0,.16,.06,false);belly.scale.set(1,.8,1.1);
    const head=A.head=grp(inner,0,.28,.2);const sk=meshIn(head,sphOf(.15),P.b,0,0,0,false);meshIn(head,sphOf(.08),P.snout,0,-.04,.1,false);bx(head,.04,.04,.03,0xff8a9a,0,-.02,.17);
    for(const sx of[-1,1]){const e=meshIn(head,sphOf(.06),P.ear,sx*.1,.12,-.02,false);e.scale.set(1,1.1,.5);(A.ears=A.ears||[]).push(e);meshIn(head,sphOf(.03),0x111111,sx*.07,.04,.12,false);meshIn(head,sphOf(.09),P.b,sx*.1,-.05,.06,false)}
    for(const [sx,sz,front] of[[-1,.16,1],[1,.16,1],[-1,-.12,0],[1,-.12,0]]){const l=grp(inner,sx*.1,.1,sz);bx(l,.06,.1,.08,P.belly,0,-.05,0);A.legs.push({l,ph:(sx*sz>0)?0:Math.PI,front})}
    for(const sx of[-1,1]){meshIn(inner,sphOf(.04),P.belly,sx*.07,.15,.26,false);for(const k of[-.03,.03]){const w=box(.15,.004,.004,0xeeeeee,sx*.15,.27+k,.34,inner,{ns:true});w.rotation.y=sx*.25}}
    g.scale.setScalar(.9);
  }
  if(kind==='dog')g.scale.setScalar(1.15);
  A.mode='idle';A.tick=(T,mode,seed)=>{
    mode=mode||'idle';const t=T+(seed||0),dg=kind==='dog',cat=kind==='cat';
    inner.position.y=0;inner.rotation.x=0;inner.rotation.z=0;
    for(const L of A.legs){L.l.visible=mode!=='sleep';L.l.rotation.x=0}
    if(mode==='walk'){const sp=dg?10:cat?8:12;for(const L of A.legs)L.l.rotation.x=Math.sin(t*sp+L.ph)*.7;inner.position.y=Math.abs(Math.sin(t*sp))*.05;inner.rotation.z=Math.sin(t*sp*.5)*.04;A.head.rotation.x=Math.sin(t*sp)*.06;A.head.rotation.y=0}
    else if(mode==='play'){inner.position.y=Math.abs(Math.sin(t*7))*.28;inner.rotation.x=-Math.abs(Math.sin(t*7))*.3;for(const L of A.legs)L.l.rotation.x=Math.sin(t*14+L.ph)*.5;A.head.rotation.y=Math.sin(t*3)*.4}
    else if(mode==='sit'){inner.rotation.x=-.5;inner.position.y=.02;for(const L of A.legs)if(!L.front)L.l.rotation.x=.9;A.head.rotation.x=.5;A.head.rotation.y=Math.sin(t*.8)*.4}
    else if(mode==='sleep'){inner.position.y=-.2;inner.scale.y=1;A.head.rotation.x=.7;A.head.rotation.y=.4;inner.rotation.z=Math.sin(t*1.4)*.02}
    else{A.head.rotation.x=Math.sin(t*.9)*.08;A.head.rotation.y=Math.sin(t*.6)*.5;inner.position.y=Math.sin(t*1.6)*.01}
    if(mode==='sleep'){inner.scale.y=1+Math.sin(t*1.5)*.04}else inner.scale.y=1;
    if(A.eyes){const cl=mode==='sleep'||((t*.9)%4)>3.85;A.eyes.forEach(e=>e.scale.y=e.userData.by*(cl?.15:1))}
    if(kind==='rabbit'){
      if(mode==='walk'){const h=Math.abs(Math.sin(t*8));inner.position.y=h*.16;inner.rotation.x=-Math.sin(t*8)*.18;for(const L of A.legs)L.l.rotation.x=(L.front?1:-1)*Math.sin(t*8)*.8;A.head.rotation.x=.05}
      else if(mode==='sleep'){inner.position.y=-.1;A.head.rotation.x=.45;inner.scale.y=.85+Math.sin(t*1.6)*.03}
      else{A.head.rotation.x=Math.sin(t*1.4)*.1;A.head.rotation.y=Math.sin(t*.6)*.5;inner.position.y=0}
      if(A.ears)A.ears.forEach((e,i)=>{const sx=i?1:-1;e.rotation.z=-sx*(mode==='sleep'?.45:.12)+Math.sin(t*3+i*2)*(mode==='sleep'?0:.06);e.rotation.x=(mode==='sleep'?.2:-.12)+((t*.7+i)%5>4.7?.4:0)})}
    if(A.tongue)A.tongue.visible=mode==='walk'||mode==='play'||(mode==='idle'&&Math.sin(t*1.2)>.3);
    if(A.ears)for(let i=0;i<A.ears.length;i++){const sx=i?1:-1;if(dg)A.ears[i].rotation.z=sx*(.35+(mode==='walk'?Math.sin(t*10)*.2:0))}
    if(A.tail){if(dg){A.tail.rotation.y=Math.sin(t*(mode==='walk'||mode==='play'?16:mode==='sleep'?.6:6))*(mode==='sleep'?.1:.6);A.tail.rotation.x=mode==='sit'?-.2:-.7}
      else if(cat){A.tail.rotation.y=(mode==='sleep'?1.2:0)+Math.sin(t*(mode==='play'?9:1.6))*(mode==='sleep'?.04:.4);A.tail.rotation.x=mode==='sleep'?-.1:mode==='walk'?-1.05:-.85;A.tailSeg.forEach((s,i)=>{s.rotation.x=-.25+Math.sin(t*2+i)*.12;s.rotation.y=Math.sin(t*2.2+i*.7)*.25})}}
  };
  return A}
