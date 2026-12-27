/* ===== 여행 가이드 1·2·3단계 전용 장면: 신혼여행 맵 9곳 위에서 '내가 깃발 들고 관광객을 이끈다' =====
 * 기존 여행 맵(travel_xx)을 그대로 바탕으로 쓰고, 변형 장면 엔진 위에 가이드 소품과 따라 걷는 관광객을 얹는다.
 *  1단계(신입): 작은 깃발, 관광객 4명 — 한옥마을 · 일본 · 중국
 *  2단계(베테랑 투어 리더): 큰 깃발 + 헤드셋, 같은 모자를 쓴 단체 9명 + 관광버스 — 유럽 · 미국 · 호주
 *  3단계(원정 가이드): 큰 배낭 + 초록 깃발, 배낭·등산 스틱의 트레킹 대원 8명 한 줄 — 이집트 · 러시아 · 브라질 */
(function(){
  const CFG={
    1:{n:4,gap:1.5,pole:2.3,cloth:'#d83a3a',txt:'가이드',tag:'신입 가이드',tagc:'#d83a3a',pack:false,mic:false,cap:false,lane:.6},
    2:{n:9,gap:1.25,pole:3.4,cloth:'#f4c02a',txt:'TOUR',tag:'투어 리더',tagc:'#2a5fa8',pack:false,mic:true,cap:true,lane:.55},
    3:{n:8,gap:1.35,pole:3.7,cloth:'#3a9a4a',txt:'원정',tag:'원정 가이드',tagc:'#2a7a3a',pack:true,mic:false,cap:true,lane:.28}
  };
  const TOP=[0xe0a050,0x6a9a6a,0x8a6ad0,0xd06a6a,0x5a8de0,0xf0a8c0,0xf4f0d8,0x4aa8a8];
  const CAPC={2:[0xe8403a,0x2a5fa8,0xf4c02a],3:[0x3a6a3a,0x8a5a2a,0x2a4a6a]};
  function clothTex(cfg){return (c,w,h)=>{c.fillStyle=cfg.cloth;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 44px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(cfg.txt,w/2,h/2+2)}}
  function guideKit(C,stage){
    const o=C.o,b=o.base,cx=b.cx,g=C.g,path=b.path,cfg=CFG[stage];
    if(!path)return;
    /* 가이드(주인공) 소품: 깃발 · 마이크 · 배낭 */
    const GG=new THREE.Group();g.add(GG);GG.userData.carried=1;
    box(.06,cfg.pole,.06,0xcfcfd4,.55,cfg.pole/2,.12,GG,{ns:true});box(.1,.1,.1,0xd8b84a,.55,cfg.pole+.04,.12,GG,{ns:true});
    for(const ry of[0,Math.PI]){canvasPlane(1.2,.75,240,150,clothTex(cfg),GG,.55+.62,cfg.pole-.45,.12+(ry?-.01:.01),ry)}
    if(cfg.mic){box(.08,.08,.08,0x15151c,.14,1.74,.3,GG,{ns:true});box(.04,.04,.26,0x15151c,.12,1.74,.2,GG,{ns:true});box(.34,.06,.06,0x15151c,0,1.88,0,GG,{ns:true})}
    if(cfg.pack){box(.75,1,.5,0xe8741a,0,1.25,-.42,GG);box(.5,.4,.2,0xc85a0a,0,1.0,-.74,GG,{ns:true});box(.1,1.4,.1,0x5a3a22,-.55,.7,.18,GG,{ns:true})}
    const LB=new THREE.Group();g.add(LB);canvasPlane(2.3,.62,230,62,(c,w,h)=>{c.fillStyle=cfg.tagc;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 36px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(cfg.tag,w/2,h/2+2)},LB,0,0,0);LB.rotation.y=.44;
    /* 따라 걷는 관광객 */
    (o.npcs=o.npcs||[]);
    const fol=[];
    for(let i=0;i<cfg.n;i++){
      const capC=cfg.cap?CAPC[stage][i%3]:null;
      const out={top:cfg.cap?capC:TOP[(i*3+C.seed)%8],bottom:[0x3a4256,0x5a6a98,0x4a4a56][i%3],jacket:null,tie:null,skirt:stage!==3&&i%3===1,ribbon:null,shoe:stage===3?0x5a4a3a:0xf0f0f0,cap:capC};
      const p=addNpc(o,0,0,0,{pose:'walk',age:22+((i*7)%36),male:i%2===0,outfit:out});
      if(cfg.pack){box(.5,.7,.3,[0x3a6a3a,0xc85a1a,0x2a5a8a,0x7a3a8a][i%4],0,1.15,-.3,p.g);box(.04,1.5,.04,0x8a7a6a,.34,.7,.18,p.g,{ns:true})}
      fol.push({p,fr:-(2.4+i*cfg.gap),lane:stage===3?(i%2?.3:-.3):((i%3)-1)*cfg.lane})
    }
    /* 단체 관광이라 길가에 관광버스 한 대 */
    if(stage===2){const bus=new THREE.Group();bus.position.set(-18,0,11.6);g.add(bus);box(6.2,2.3,2.2,0xd8362a,0,1.6,0,bus);box(6.24,.24,2.24,0xf4f4f4,0,2.5,0,bus,{ns:true});for(let i=0;i<5;i++)for(const s of[1,-1])box(.9,.7,.06,0x8ac8e8,-2.2+i*1.1,1.7,s*1.12,bus,{ns:true});box(6.2,.5,2.2,0xc8c8d0,0,.5,0,bus,{ns:true});for(const x of[-2,2])for(const s of[1,-1])box(.9,.9,.3,0x16161c,x,.5,s*1.1,bus,{ns:true})}
    C.tick(T=>{
      if(typeof me==='undefined'||!me||!me.g)return;
      const m=me.g.position;GG.position.set(m.x-cx,m.y,m.z);GG.rotation.y=me.g.rotation.y;LB.position.set(m.x-cx,m.y+(cfg.pole>3?4.4:3.2),m.z);
      for(const f of fol){const q=pathPos(path,S.walkD+f.fr),nx=Math.cos(q.yaw)*f.lane,nz=-Math.sin(q.yaw)*f.lane;placePerson(f.p,cx+q.x+nx,0,q.z+nz,q.yaw)}
    });
  }
  VKITS.tg1=C=>guideKit(C,1);VKITS.tg2=C=>guideKit(C,2);VKITS.tg3=C=>guideKit(C,3);
  const LIST=[['travel_g1_kr','travel_kr',1,'한옥마을 첫 인솔'],['travel_g1_jp','travel_jp',1,'일본 첫 인솔'],['travel_g1_cn','travel_cn',1,'중국 첫 인솔'],
    ['travel_g2_eu','travel_eu',2,'유럽 단체 투어'],['travel_g2_us','travel_us',2,'미국 단체 투어'],['travel_g2_au','travel_au',2,'호주 단체 투어'],
    ['travel_g3_eg','travel_eg',3,'이집트 원정 가이드'],['travel_g3_ru','travel_ru',3,'러시아 원정 가이드'],['travel_g3_br','travel_br',3,'브라질 원정 가이드']];
  for(const [key,base,stage,nm] of LIST){
    const b=SCENES[base];if(!b)continue;
    const o=Object.create(b);o.vx=true;o.key=key;o.base=b;o.kits=['tg'+stage];o.sign=null;o.root=new THREE.Group();o.root.visible=false;o.npcs=[];o.built=false;o.tick=undefined;o.cam=b.cam;
    SCENES[key]=o;try{PLACE_N[key]=nm}catch(e){}
  }
})();
