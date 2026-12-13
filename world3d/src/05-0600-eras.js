/* ===== 시대 이벤트 장면: 🏟️ 평창 올림픽 경기장 · 📺 올림픽 응원 거실 · 🍓 탕후루 가게 · 🍫 두바이 초콜릿 가게 · 🍪 두쫀쿠 가게 =====
 * 2018 평창 동계올림픽 / 2022 탕후루 열풍 / 2023 두바이 초콜릿 열풍 / 2025 두쫀쿠 열풍을 다루는 장면들. */
(function(){
  const OUT=(t,b,j,cap)=>({top:t,bottom:b||0x2a2a38,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:cap||null});
  /* 🏟️ 올림픽 경기장 (컬링·아이스 경기장 느낌) */
  (function(){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,60,40,0xdfe8f2,0,'tile');
    B(22,.12,8,0xe8f4ff,0,.08,-2,{ns:true});B(22,.04,.2,0xcc3a3a,0,.16,-2,{ns:true});B(.2,.04,8,0x3a6ac8,-8,.16,-2,{ns:true});B(.2,.04,8,0x3a6ac8,8,.16,-2,{ns:true});   // 얼음판과 라인
    for(const [x,c] of[[-4,0xcc3a3a],[4,0x3a6ac8]]){const m=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,.04,28),new THREE.MeshLambertMaterial({color:c,transparent:true,opacity:.75}));m.position.set(x,.17,-2);root.add(m)}   // 하우스 원
    for(let r=0;r<4;r++)B(26,.7,1.4,[0x4a6a98,0x5a7aa8,0x6a8ab8,0x7a9ac8][r],0,.4+r*.7,-8-r*1.4);   // 객석
    canvasPlane(10,3,600,180,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#1a4aa8');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#cc3a3a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#14305a';c.font="bold 56px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('PYEONGCHANG 2018',w/2,h*.42);c.font="28px 'Malgun Gothic',sans-serif";c.fillText('동계올림픽',w/2,h*.75)},root,0,6.2,-13);
    const flags=[];for(let i=0;i<10;i++){const f=B(1.2,.8,.04,[0xcc3a3a,0x3a6ac8,0xffffff,0xffd23f,0x2a8a5a][i%5],-9+i*2,4.6,-6,{ns:true});B(.05,2,.05,0x888,-9+i*2,3.8,-6,{ns:true});flags.push(f)}
    const o=regScene('olympic_arena',{root,cx,spots:{stand:{x:0,y:0,z:3.4,yaw:Math.PI},sit:{x:0,y:0,z:3.4,yaw:Math.PI}},cam:{pos:[6,4.4,10],look:[0,1.2,-4]},env:{hemi:.85,sun:.4},bg:0xcfe0f4});
    for(const [x,z,c,pose] of[[-1.2,-1,0xcc3a3a,'idle'],[1.2,-1,0xcc3a3a,'idle'],[-4,-2.4,0x3a6ac8,'idle'],[4,-2.2,0x3a6ac8,'idle']])addNpc(o,x,z,Math.PI/2,{pose,age:26,male:x>0,outfit:OUT(c,0x2a2a38)});
    for(let r=0;r<3;r++)for(let i=0;i<8;i++){const x=-9+i*2.6+((r*7)%3)*.2;addNpc(o,x,-7.4-r*1.4+.4,0,{pose:i%2?'wave':'clap',y:.9+r*.7,age:18+((i*5+r*3)%25),male:(i+r)%2===0,outfit:OUT([0xcc3a3a,0x3a6ac8,0xffffff,0xffd23f][(i+r)%4],0x2a2a38)})}
    o.tick=T=>flags.forEach((f,i)=>{f.rotation.y=Math.sin(T*3+i)*.25;f.position.y=4.6+Math.sin(T*2+i)*.04});
  })();
  /* 📺 올림픽 응원 거실 */
  (function(){
    const {root,B,o}=homeScene('olympic_home',14,10,4.2,0xd8c8a8,0xf4ead6,0xb89a68,'wood',null,{sit:{x:-1.6,y:0,z:1.6,yaw:Math.PI},stand:{x:-1.6,y:0,z:1.6,yaw:Math.PI}},{pos:[5.6,3.8,6.8],look:[0,1.3,-1.4]},{hemi:.85,sun:.3},0xefe4cc);
    B(5,2.4,.3,0x15151a,0,1.8,-4.4);canvasPlane(4.6,2,460,200,(c,w,h)=>{c.fillStyle='#bfe0ff';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,h*.55,w,h*.45);c.fillStyle='#2a6aa8';c.beginPath();c.moveTo(60,h*.9);c.lineTo(160,h*.3);c.lineTo(260,h*.9);c.fill();c.fillStyle='#cc3a3a';c.fillRect(w-120,20,100,30);c.fillStyle='#fff';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText('LIVE · 올림픽',w-114,42);c.fillStyle='#14305a';c.font="bold 26px 'Malgun Gothic',sans-serif";c.fillText('쇼트트랙 결승',20,h-18)},root,0,1.8,-4.24);   // TV
    B(5,.5,1.4,0x8a5a3a,0,.25,-4);B(5,.9,1,0x6a8ab8,-.4,.45,.6);B(5,1.5,.3,0x6a8ab8,-.4,1,1.0,{ns:true});   // TV장·소파
    B(2,.1,1.2,0x9a6a3a,0,.9,-1.2);for(let i=0;i<4;i++)B(.5,.3,.5,[0xe8a838,0xcc3a3a,0xf4f0d8,0x3a8a4a][i],-.7+i*.45,1.1,-1.2,{ns:true});   // 간식 상
    for(const [x,c] of[[-5.8,0xcc3a3a],[-5.2,0x3a6ac8]]){B(.05,2,.05,0x888,x,1.4,-3.6,{ns:true});B(1.2,.8,.04,c,x+.6,2.1,-3.6,{ns:true})}   // 태극기·응원 깃발
    const L=new THREE.PointLight(0xfff0d0,.9,22);L.position.set(0,3.4,0);root.add(L);
    for(const [x,z,pose,m,col] of[[-.4,.6,'wave',true,0xcc3a3a],[1,.7,'wave',false,0x3a6ac8],[-2.6,.5,'idle',true,0xe8a838]])addNpc(o,x,z,Math.PI,{pose,age:22+(x>0?3:0),male:m,outfit:OUT(col,0x2a2a38),y:pose==='idle'?undefined:undefined});
  })();
  /* 🍬 유행 디저트 가게: 따뜻한 갈색 카페 분위기 · 유리 진열장 · 칠판 메뉴(상품 그림) · 펜던트 조명
   * 가게마다 진열장 안 상품(마카롱 · 탕후루 · 두쫀쿠 · 두바이 초콜릿)과 칠판 그림이 다르다. */
  function dessertShop(key,sign,signCol,type){
    const {root,B,o}=homeScene(key,12,9,4.2,0x9a6a3c,0x6e4a30,0x3e2818,'wood',null,{stand:{x:.4,y:0,z:2.6,yaw:Math.PI},sit:{x:.4,y:0,z:2.6,yaw:Math.PI}},{pos:[5,3.4,6.8],look:[0,1.3,-1.6]},{hemi:.55,sun:.22},0x2a1c12);
    const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0x000000,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};
    const cyl=(r,h,n)=>new THREE.CylinderGeometry(r,r,h,n||20),sph=r=>new THREE.SphereGeometry(r,16,12);
    /* 벽: 짙은 갈색 나무 판넬 */
    B(12,1.5,.12,0x4a2e1a,0,.75,-4.42);
    for(let i=0;i<12;i++)B(.04,1.5,.14,0x3a2214,-5.5+i,.75,-4.41,{ns:true});
    /* 선반과 머그컵·병 */
    for(const [x,w] of[[-4.1,3.4],[4.1,3.4]]){
      B(w,.08,.5,0x8a5a30,x,2.0,-4.15);B(w,.08,.5,0x8a5a30,x,2.7,-4.15);
      for(let k=0;k<6;k++){const cx=x-w/2+.35+k*(w-.7)/5;M(cyl(.11,.17,14),k%2?0xf4ecdc:0xc8a070,cx,2.13,-4.15);M(cyl(.09,.26,12),[0xc8e0c8,0xe8c8a0,0xf4ecdc][k%3],cx,2.85,-4.15)}
    }
    /* 칠판 메뉴판 (상품 그림 + 가격) */
    B(4.2,2.2,.12,0x6a4426,0,2.65,-4.36);
    canvasPlane(3.9,1.9,780,380,(c,w,h)=>{
      c.fillStyle='#22201c';c.fillRect(0,0,w,h);
      c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=3;c.strokeRect(10,10,w-20,h-20);
      c.fillStyle='#fff4dc';c.font="bold 66px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(sign,w/2,62);
      c.font="26px 'Malgun Gothic',sans-serif";c.fillStyle='#d8c8a8';c.fillText(type==='mac'?'수제 마카롱 · 커피 · 홍차':type==='tang'?'과일 탕후루 · 수제 음료':type==='ddk'?'두바이 쫀득 쿠키 · 커피':'두바이 초콜릿 · 핫초코',w/2,112);
      const ell=(x,y,rx,ry,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()};
      if(type==='mac'){[['#ff9ac8',0],['#a8e8b8',1],['#f8e0a0',2],['#c8a8e8',3]].forEach(([col,i])=>{const x=130+i*170,y=240;ell(x,y+34,56,18,col);ell(x,y+14,50,12,'#fff6e8');ell(x,y-6,56,18,col);ell(x-18,y-12,10,5,'rgba(255,255,255,.7)')})}
      else if(type==='tang'){for(let k=0;k<4;k++){const x=130+k*170;c.fillStyle='#d8c8a0';c.fillRect(x-3,170,6,150);const col=['#ff2a48','#9ad84a','#ff9a1a','#7a2aa8'][k];for(let i=0;i<4;i++){ell(x,200+i*34,26,18,col);ell(x-8,193+i*34,7,4,'rgba(255,255,255,.8)')}}}
      else if(type==='ddk'){for(let k=0;k<3;k++){const x=170+k*220,y=250;ell(x,y,70,52,'#5a3320');ell(x,y-10,58,36,'#3a2012');if(k===1){ell(x,y,52,40,'#8ab83a');ell(x,y,20,14,'#f4ecd0')}}}
      else{for(let k=0;k<3;k++){const x=160+k*230;c.fillStyle='#5a3a1a';c.fillRect(x-60,200,120,70);c.fillStyle='#7a5a2a';for(let a=0;a<3;a++)c.fillRect(x-60+a*40,200,38,70);ell(x,200,12,6,'#8ab83a')}}
      c.font="bold 28px 'Malgun Gothic',sans-serif";c.fillStyle='#ffd88a';
      c.fillText(type==='mac'?'각 2,800원':type==='tang'?'꼬치 4,000원':type==='ddk'?'개당 6,500원':'조각 7,000원',w/2,350);
    },root,0,2.65,-4.29);
    /* 펜던트 조명 */
    for(const x of[-3.4,0,3.4]){B(.03,.8,.03,0x2a1a10,x,3.8,-1.2,{ns:true});M(new THREE.ConeGeometry(.42,.34,18),0xd8a860,x,3.3,-1.2);M(sph(.13),0xfff0b8,x,3.17,-1.2,0xffd88a)}
    for(const x of[-2.6,2.6]){const L=new THREE.PointLight(0xffc880,1.15,16);L.position.set(x,3.0,-.6);root.add(L)}
    /* 카운터: 짙은 원목 + 대리석 상판, 에스프레소 머신 */
    B(7.4,1.1,1.2,0x5a3820,0,.55,-3.2);B(7.7,.12,1.4,0xe6dccb,0,1.16,-3.2,{ns:true});
    for(let i=0;i<9;i++)B(.04,1,.05,0x3a2414,-3.4+i*.85,.55,-2.58,{ns:true});
    B(.9,.62,.6,0xc8c8cc,3.0,1.53,-3.4);B(.9,.1,.64,0x2a2a2e,3.0,1.88,-3.4,{ns:true});M(cyl(.06,.2,10),0xf4ecdc,2.7,1.32,-3.0);
    /* 유리 진열장 + 상품 */
    M(new THREE.BoxGeometry(3.6,.9,.85),0xdfeaf0,-.8,1.68,-3.05,0x000000,.16);
    B(3.6,.06,.85,0x6a4426,-.8,1.2,-3.05,{ns:true});B(3.6,.05,.85,0xdccfb8,-.8,1.6,-3.05,{ns:true});
    const item=(x,y,z,k)=>{
      if(type==='mac'){const col=[0xff9ac8,0xa8e8b8,0xf8e0a0,0xc8a8e8,0xff9a7a,0x8ac8f0][k%6];M(cyl(.14,.06,16),col,x,y,z);M(cyl(.12,.05,16),0xfff4e0,x,y+.055,z);M(cyl(.14,.06,16),col,x,y+.11,z)}
      else if(type==='tang'){const col=[0xff2a48,0x9ad84a,0xff9a1a,0x7a2aa8][k%4];M(cyl(.012,.5,6),0xe8d8b0,x,y+.2,z);for(let q=0;q<3;q++){M(sph(.09),col,x,y+.12+q*.15,z,0x300808);M(sph(.02),0xffffff,x-.03,y+.15+q*.15,z+.07,0x666666)}}
      else if(type==='ddk'){const m=M(sph(.15),0x5a3320,x,y+.1,z);m.scale.set(1,.8,1);M(sph(.045),0x8ab83a,x,y+.2,z+.05,0x1a3a08)}
      else{M(new THREE.BoxGeometry(.3,.1,.16),0x4a2a14,x,y+.06,z);M(sph(.03),0x8ab83a,x-.08,y+.13,z)}
    };
    for(let k=0;k<9;k++){item(-2.3+k*.4,1.23,-3.1,k);item(-2.3+k*.4+.15,1.63,-3.0,k+2)}
    /* 대표 상품: 케이크 스탠드 위에 조금 크게 */
    M(cyl(.38,.04,24),0xf4ecdc,-3.3,1.44,-3.1);M(cyl(.06,.22,10),0xf4ecdc,-3.3,1.33,-3.1);M(cyl(.22,.04,16),0xf4ecdc,-3.3,1.22,-3.1);
    if(type==='mac'){[0xff9ac8,0xa8e8b8,0xf8e0a0,0xc8a8e8,0xff9a7a].forEach((c,i)=>{const y=1.5+i*.12;M(cyl(.2,.05,18),c,-3.3,y,-3.1);M(cyl(.17,.045,18),0xfff4e0,-3.3,y+.05,-3.1)})}
    else if(type==='tang'){M(cyl(.2,.3,16),0xf4ecdc,-3.3,1.62,-3.1);for(let k=0;k<7;k++){const a=k/7*Math.PI*2,x=-3.3+Math.cos(a)*.1,z=-3.1+Math.sin(a)*.1;M(cyl(.012,.8,6),0xe8d8b0,x,2.1,z);for(let q=0;q<3;q++)M(sph(.085),0xff2a48,x,1.88+q*.16,z,0x300808)}}
    else if(type==='ddk'){const m=M(sph(.3),0x5a3320,-3.3,1.74,-3.1);m.scale.set(1,.8,1);const d=M(cyl(.22,.02,20),0x8ab83a,-3.3,1.74,-2.82,0x0a1a04);d.rotation.x=Math.PI/2;M(cyl(.07,.02,12),0xf4ecd0,-3.3,1.74,-2.81).rotation.x=Math.PI/2}
    else{for(let q=0;q<3;q++)M(new THREE.BoxGeometry(.5,.12,.26),0x4a2a14,-3.3,1.52+q*.13,-3.1)}
    /* 원형 테이블과 의자, 화분 */
    for(const [x,z] of[[-4.6,-.3],[4.7,-.5],[-4.8,2.0]]){
      M(cyl(.55,.07,24),0xb88a58,x,.86,z);M(cyl(.07,.82,10),0x3a2414,x,.43,z);M(cyl(.3,.05,16),0x3a2414,x,.03,z);
      for(const dx of[-.8,.8]){B(.5,.08,.5,0x7a4a28,x+dx,.5,z,{ns:true});B(.5,.5,.06,0x7a4a28,x+dx,.8,z+(dx>0?.22:-.22),{ns:true});B(.05,.5,.05,0x3a2414,x+dx,.25,z,{ns:true})}
      M(cyl(.09,.14,10),0xf4ecdc,x,.97,z);M(sph(.06),[0xff8aa8,0xffd23f,0xa0e8b0][Math.abs(Math.round(x))%3],x,1.08,z);
    }
    for(const [x,z] of[[-5.4,-3.7],[5.4,-3.7]]){M(cyl(.3,.45,14),0xb86a3a,x,.23,z);M(sph(.42),0x3a8a4a,x,.85,z);M(sph(.3),0x4aa05a,x+.18,1.15,z)}
    const L=new THREE.PointLight(0xffd8a0,.7,18);L.position.set(0,3.4,2);root.add(L);
    /* 줄 서 있는 손님들 */
    const D=t=>OUT(t,0x2a2a38);
    for(let i=0;i<5;i++)addNpc(o,-1.6+i*.9,.1+i*.6,Math.PI,{pose:'idle',age:15+i*4,male:i%2===0,outfit:D([0xff9ac8,0x6ab8e8,0xe8c040,0xa0e8b0,0xf4a870][i])});
    addNpc(o,0,-4,0,{pose:'idle',age:30,male:false,outfit:OUT(0x6a4426,0xf4f4f6,null,0xf4f4f6)});
    return o}
  dessertShop('macaron_shop','마카롱',"#c84a8a",'mac');
  dessertShop('tanghulu_shop','탕후루',"#cc2a5a",'tang');
  dessertShop('dubaichoco_shop','두바이 초콜릿',"#6a3a1a",'choco');
  dessertShop('dujjonku_shop','두쫀쿠',"#5a3a8a",'ddk');
  /* 📺 코로나19 뉴스 특보: 거실 TV 속 뉴스 화면(앵커·확진자 그래프·지도·속보 자막)이 계속 움직인다 */
  (function(){
    const {root,B,o}=homeScene('covid_news',14,10,4.2,0xd8c8a8,0xf4ead6,0xb89a68,'wood',null,{sit:{x:-1.2,y:0,z:1.9,yaw:Math.PI},stand:{x:-1.2,y:0,z:1.9,yaw:Math.PI}},{pos:[6.6,3.6,3.4],look:[-.4,1.8,-1.4]},{hemi:.7,sun:.2},0x1a1a22);
    B(6.4,3.6,.3,0x15151a,0,2.4,-4.5);   // 큰 TV 틀
    const cv=document.createElement('canvas');cv.width=768;cv.height=432;const g=cv.getContext('2d');
    const tex=new THREE.CanvasTexture(cv);const tvm=new THREE.Mesh(new THREE.PlaneGeometry(6,3.3),new THREE.MeshBasicMaterial({map:tex}));tvm.position.set(0,2.4,-4.33);root.add(tvm);
    const tvl=new THREE.PointLight(0x9ac8ff,.9,18);tvl.position.set(0,2.4,-2.8);root.add(tvl);
    const NEWS='▶ 신종 코로나바이러스 감염증 확산 ▶ 정부, 사회적 거리두기 강화 ▶ 전국 학교 개학 연기 ▶ 마스크 착용·손 씻기 당부 ▶ 약국 마스크 대기 줄 이어져 ▶ 방역 당국 "불필요한 외출 자제" ▶ ';
    const draw=T=>{
      const W=768,H=432;
      const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#0a1a3a');bg.addColorStop(1,'#14305a');g.fillStyle=bg;g.fillRect(0,0,W,H);
      g.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<W;i+=48)g.fillRect(i,0,1,H);
      // 상단 바
      g.fillStyle='#cc2a2a';g.fillRect(0,0,W,46);g.fillStyle='#fff';g.font="bold 28px 'Malgun Gothic',sans-serif";g.textBaseline='middle';g.fillText('인생뉴스 9',18,24);g.font="bold 20px 'Malgun Gothic',sans-serif";g.fillText('NEWS 특보',200,24);
      const live=Math.sin(T*4)>0;g.fillStyle=live?'#fff':'#ff8a8a';g.fillRect(W-120,10,100,26);g.fillStyle='#cc2a2a';g.font="bold 18px sans-serif";g.fillText('● LIVE',W-108,24);
      // 왼쪽: 지도와 확산 지점
      g.fillStyle='#0e2850';g.fillRect(24,64,300,240);g.strokeStyle='#4a8aff';g.strokeRect(24,64,300,240);
      g.fillStyle='#2a5a9a';g.beginPath();g.moveTo(110,95);g.lineTo(200,85);g.lineTo(250,130);g.lineTo(235,200);g.lineTo(255,255);g.lineTo(170,290);g.lineTo(115,250);g.lineTo(95,180);g.closePath();g.fill();
      const dots=[[180,160],[150,210],[210,235],[140,130],[225,175],[185,260]];
      dots.forEach(([x,y],i)=>{const r=6+((T*6+i*3)%18);g.strokeStyle=`rgba(255,80,80,${1-(r-6)/18})`;g.lineWidth=2;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.fillStyle='#ff5050';g.beginPath();g.arc(x,y,5,0,7);g.fill()});
      g.fillStyle='#bcd8ff';g.font="bold 16px 'Malgun Gothic',sans-serif";g.fillText('확진 발생 지역',36,84);
      // 오른쪽 위: 앵커
      g.fillStyle='#1c2f58';g.fillRect(340,64,404,240);
      g.fillStyle='#e8c8a8';g.beginPath();g.arc(560,140,34,0,7);g.fill();g.fillStyle='#2a1a10';g.beginPath();g.arc(560,128,36,Math.PI,0);g.fill();
      g.fillStyle='#3a3f58';g.fillRect(500,176,120,110);g.fillStyle='#fff';g.fillRect(550,176,20,40);g.fillStyle='#cc2a2a';g.fillRect(556,180,8,34);
      g.fillStyle='#14203a';g.fillRect(340,262,404,42);g.fillStyle='#bcd8ff';g.font="bold 15px 'Malgun Gothic',sans-serif";g.fillText('앵커 · 스튜디오 연결',354,284);
      // 확진자 그래프
      g.fillStyle='#0e2850';g.fillRect(24,318,300,66);g.fillStyle='#bcd8ff';g.font="bold 14px 'Malgun Gothic',sans-serif";g.fillText('일일 확진자 수',32,332);
      for(let i=0;i<14;i++){const hh=6+i*3.4+Math.sin(T*2+i)*2;g.fillStyle=i>9?'#ff5a5a':'#ffb04a';g.fillRect(36+i*20,380-hh,14,hh)}
      // 헤드라인
      g.fillStyle='#ffd23f';g.fillRect(340,318,404,30);g.fillStyle='#14203a';g.font="bold 20px 'Malgun Gothic',sans-serif";g.fillText('속보 | 코로나19 전국 확산',352,334);
      g.fillStyle='#fff';g.font="bold 18px 'Malgun Gothic',sans-serif";g.fillText('마스크 착용·손 씻기를 당부합니다',352,366);
      // 하단 자막(흐르는 글씨)
      g.fillStyle='#0a0f1e';g.fillRect(0,H-44,W,44);g.fillStyle='#ffd23f';g.font="bold 22px 'Malgun Gothic',sans-serif";const tw=g.measureText(NEWS).width,off=(T*90)%tw;g.fillText(NEWS,-off,H-22);g.fillText(NEWS,-off+tw,H-22);
      tex.needsUpdate=true};
    draw(0);
    /* 거실 */
    B(6.8,.5,1.4,0x8a5a3a,0,.25,-4);   // TV장
    B(5,.9,1,0x6a8ab8,-1,.45,2.7);B(5,1.5,.3,0x6a8ab8,-1,1,3.2,{ns:true});B(.5,1.2,1,0x6a8ab8,-3.4,.7,2.7);B(.5,1.2,1,0x6a8ab8,1.4,.7,2.7);   // 소파
    B(1.8,.1,1.1,0x9a6a3a,-.6,.9,.2);for(let i=0;i<3;i++)B(.4,.12,.4,[0xf4f0d8,0xcc3a3a,0xe8c040][i],-1+i*.45,1.03,.2,{ns:true});B(.14,.16,.14,0xcc3a3a,-.3,1.1,.1,{ns:true});   // 탁자 위 마스크와 간식
    B(.5,1.4,.5,0x555,5.4,.7,-2.4,{ns:true});meshIn(root,sphOf(.8),0x4a9a5a,5.4,1.6,-2.4,false);   // 화분
    const OUTF=(t)=>({top:t,bottom:0x3a3a4a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee,cap:null});
    addNpc(o,-2.2,2.4,Math.PI,{pose:'sit',age:44,male:true,outfit:OUTF(0x6a8a6a)});addNpc(o,-.2,2.4,Math.PI,{pose:'sit',age:41,male:false,outfit:OUTF(0xd8a0a8)});addNpc(o,.8,2.4,Math.PI,{pose:'sit',age:12,male:false,scale:.7,outfit:OUTF(0xffd23f)});
    let lt=-1;o.tick=T=>{if(T-lt>.12){lt=T;draw(T)}tvl.intensity=.8+Math.sin(T*6)*.12};
  })();
})();
