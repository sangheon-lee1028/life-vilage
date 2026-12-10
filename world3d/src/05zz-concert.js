/* ===== 콘서트 관람 4곳: 래퍼 공연 · 아이돌 콘서트 · 가수(발라드) 콘서트 · 야외 페스티벌 =====
 * 관객 속에서 무대를 바라본다. 트러스 조명이 번쩍이고, 앞줄 관객들은 응원봉·휴대폰 불빛을 흔든다.
 * 장면 이름: cc_rap · cc_idol · cc_singer · cc_fest (콘서트 행동의 세부 선택에서 호출된다) */
(function(){
  const OUT=(t,b,j,cap)=>({top:t,bottom:b||0x2a2a38,jacket:j||null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:cap||null});
  const rnd=(()=>{let s=12345;return()=>{s=(s*9301+49297)%233280;return s/233280}})();
  function build(key,cfg){
    const {root,cx}=newRoot(),B=Bx(root);
    ground(root,70,50,cfg.floor||0x202028,0,'asphalt');
    /* 무대 + 트러스 + 스피커 */
    B(18,1.1,5.4,cfg.stage||0x2a2a34,0,.55,-8.8);B(18.2,.12,5.6,cfg.edge||0x888,0,1.12,-8.8,{ns:true});
    for(const x of[-8.8,8.8]){B(.35,7,.35,0x555a66,x,3.5,-7.2,{ns:true});B(1.4,3,1.2,0x15151a,x*1.18,1.5,-8,{ns:true});B(1,.9,.1,0x2a2a32,x*1.18,2.3,-7.35,{ns:true})}
    B(18.4,.3,.3,0x666a76,0,7,-7.2,{ns:true});B(18.4,.3,.3,0x666a76,0,5.6,-7.2,{ns:true});
    const lamps=[];for(let i=0;i<9;i++){const col=cfg.lights[i%cfg.lights.length];lamps.push([glow(.5,.5,.5,col,-8+i*2,6.7,-7,root),col]);}
    const spots=[];for(const [x,col] of[[-5,cfg.lights[0]],[0,cfg.lights[1%cfg.lights.length]],[5,cfg.lights[2%cfg.lights.length]]]){const l=new THREE.PointLight(col,1.4,24);l.position.set(x,6,-5);root.add(l);spots.push(l)}
    /* 뒤 대형 화면 */
    canvasPlane(11,5,660,300,cfg.screen,root,0,4.8,-11.4);
    if(cfg.extra)cfg.extra(root,B);
    const o=regScene(key,{root,cx,spots:{stand:{x:0,y:0,z:.6,yaw:Math.PI},sit:{x:0,y:0,z:.6,yaw:Math.PI}},cam:{pos:[2.4,3.4,7.6],look:[0,2.6,-8]},env:cfg.env||{hemi:.4,sun:.06},bg:cfg.bg});
    /* 공연자 */
    (cfg.performers||[]).forEach(([x,z,pose,male,age,out,y,hair])=>addNpc(o,x,z,0,Object.assign({pose,age,male,outfit:out,y:y===undefined?1.1:y},hair!==undefined?{hair}:{})));
    /* 관객: 앞줄일수록 팔을 높이 */
    const poses=cfg.crowdPoses||['wave','dance','wave','peace','dance'];
    const crowd=[];
    for(let r=0;r<4;r++)for(let c=0;c<7;c++){
      if(r===0&&c===3)continue;if(rnd()<.18)continue;
      const x=-6.6+c*2.2+(rnd()-.5)*.8,z=2.6+r*1.7+(rnd()-.5)*.6;
      const male=rnd()<.5;addNpc(o,x,z,Math.PI+(rnd()-.5)*.3,{pose:poses[Math.floor(rnd()*poses.length)],male,age:Math.round(16+rnd()*14),outfit:OUT(cfg.crowdCols[Math.floor(rnd()*cfg.crowdCols.length)],0x2a2a38)});
      crowd.push([x,z])}
    /* 응원봉/휴대폰 불빛 */
    const sticks=[];
    if(cfg.sticks!==false)for(const [x,z] of crowd){const col=cfg.stickCols[Math.floor(rnd()*cfg.stickCols.length)];const m=glow(.07,cfg.phone?.14:.5,.07,col,x+.35,2.3,z-.2,root);sticks.push([m,x,z,rnd()*6])}
    /* 색종이 (아이돌·페스티벌) */
    const conf=[];if(cfg.confetti)for(let i=0;i<46;i++){const m=glow(.12,.04,.18,[0xff6aa8,0xffd23f,0x6ad8ff,0xffffff,0x9aff7a][i%5],rand(-9,9),rand(1,8),rand(-8,4),root);conf.push(m)}
    const fog=steam(root,0,1.2,-7.4,cfg.fog||0,0xdfe4ee,1.2,6,.7);
    o.tick=T=>{
      lamps.forEach(([m,col],i)=>setC(m,Math.sin(T*(cfg.rate||5)+i*1.3)>-.2?col:0x333344));
      spots.forEach((l,i)=>{l.intensity=.8+Math.abs(Math.sin(T*(cfg.rate||5)*.6+i*2))*1.6;l.position.x=Math.sin(T*.8+i*2)*6});
      sticks.forEach(([m,x,z,ph])=>{m.position.x=x+.35+Math.sin(T*3.2+ph)*.28;m.position.y=2.25+Math.abs(Math.sin(T*3.2+ph))*.28});
      conf.forEach((m,i)=>{m.position.y-=.03;m.position.x+=Math.sin(T*2+i)*.01;m.rotation.z=T*3+i;if(m.position.y<.2)m.position.y=8});
      if(cfg.fog)fog(T);
      if(cfg.tick)cfg.tick(T)};
    return o}
  const scr=(bg1,bg2,txt,sub,col)=>(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,bg1);g.addColorStop(1,bg2);c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle=col;c.font="bold 90px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.shadowColor=col;c.shadowBlur=28;c.fillText(txt,w/2,h*.44);c.shadowBlur=0;c.font="36px 'Malgun Gothic',sans-serif";c.fillStyle='#ffffffcc';c.fillText(sub,w/2,h*.74)};
  const LEATHER=(c,cap)=>({top:0x1a1a1f,bottom:0x15151c,jacket:c,tie:null,skirt:false,ribbon:null,shoe:0xf4f4f4,cap:cap||null});
  const IDOL=(t,sk,rb)=>({top:t,bottom:sk?0xffffff:0x2a2a38,jacket:null,tie:null,skirt:!!sk,ribbon:rb||null,shoe:0xffffff,cap:null});
  const PLAIN=(t,b)=>({top:t,bottom:b||0x2a2a38,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null});
  /* 🎤 래퍼 공연: 어두운 클럽 무대, 안개. 래퍼들은 모두 가죽 재킷에 힙하게 */
  build('cc_rap',{bg:0x0a0610,lights:[0xff3a5a,0x3a8aff,0xb04aff],rate:6,fog:5,
    screen:scr('#14061e','#2a0a38','HIP·HOP LIVE','래퍼 단독 공연','#ff5a7a'),
    performers:[
      [0,-8.6,'sing',true,27,LEATHER(0x15151a,0x15151a),1.1,0x15100c],
      [-3.2,-8.9,'sing',true,25,LEATHER(0x5a3418,0xe8e8e8),1.1,0xf0d890],
      [3.2,-8.9,'wave',true,26,LEATHER(0x7a1a1a,0x15151a),1.1,0x2b1d14],
      [-6,-9.6,'wave',false,24,LEATHER(0x15151a,null),1.1,0xff3a5a],
      [6,-9.8,'typing',true,28,LEATHER(0x1a1a22,0x15151a),1.1,0x15100c]],
    crowdCols:[0x2a2a32,0xc23a3a,0x3a3a46,0x1a3a6a,0x15151c],stickCols:[0xff3a5a,0x3a8aff,0xb04aff],phone:true,
    extra:(root,B)=>{B(2.6,1,1.1,0x15151c,6,1.6,-9.2,{ns:true});glow(1,.05,.5,0x6ad8ff,6,2.14,-9.2,root);
      for(const x of[-9.6,9.6]){B(1.2,2.4,1,0x1a1a22,x,1.2,-9,{ns:true});glow(.8,.8,.05,0xff3a5a,x,1.9,-8.46,root)}
      B(2,.3,.3,0xc8a030,0,4.4,-9.9,{ns:true})}});
  /* 💖 아이돌 콘서트: 파스텔 머리색에 반짝이는 무대 의상, 예쁘게 꾸민 멤버 여섯 명 */
  build('cc_idol',{bg:0x160a22,lights:[0xff6aa8,0x6ad8ff,0xffe08a,0xb06aff],rate:4,confetti:true,stage:0xf0e4f0,edge:0xff8ac0,env:{hemi:.6,sun:.1},
    screen:scr('#ff7ab8','#7a5aff','IDOL LIVE ♥','우리의 콘서트','#ffffff'),
    performers:[
      [0,-8.2,'dance',false,20,IDOL(0xff6aa8,true,0xffffff),1.1,0xffb0d0],
      [-2.2,-9,'dance',false,21,IDOL(0x7ad8ff,true,0xffe08a),1.1,0xa8e8ff],
      [2.2,-9,'dance',false,20,IDOL(0xffe08a,true,0xff6aa8),1.1,0xf8e0a0],
      [-4.4,-9.6,'dance',true,22,IDOL(0xb06aff,false,null),1.1,0xc8a0ff],
      [4.4,-9.6,'dance',false,21,IDOL(0x7aff9a,true,0xffffff),1.1,0xa0f0c8],
      [0,-10.4,'dance',true,23,IDOL(0xff9ac8,false,null),1.1,0xfff0f8]],
    crowdCols:[0xff9ac8,0xffffff,0x9ad8ff,0xffe08a],stickCols:[0xff6aa8,0x6ad8ff,0xffe08a,0xb06aff,0x7aff9a],crowdPoses:['wave','wave','dance','peace','wave'],
    extra:(root,B)=>{for(let i=0;i<9;i++)glow(.5,.5,.1,0xff6aa8,-7+i*1.75,1.6+Math.sin(i)*.5,-6.2,root);
      for(const x of[-5,5]){B(.1,3,.1,0xffffff,x,3.6,-6.4,{ns:true});glow(.8,.8,.1,0xff8ac0,x,5.3,-6.4,root)}}});
  /* 🎸 가수 콘서트 → 밴드 공연: 보컬 · 기타 둘 · 베이스 · 드럼 · 키보드 */
  build('cc_singer',{bg:0x120a08,lights:[0xffb060,0xff8a4a,0xffe0a0],rate:2,floor:0x1a1410,stage:0x3a2a20,edge:0xc8a060,
    screen:scr('#3a1a0a','#7a3a1a','BAND LIVE','밴드 단독 콘서트','#ffd890'),
    performers:[
      [0,-7.6,'sing',false,29,{top:0xf4ecd8,bottom:0x2a2a38,jacket:0x3a2a2a,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null},1.1,0x3a2418],
      [-3.4,-8.2,'strum',true,30,LEATHER(0x2a3a5a),1.1,0x2b1d14],
      [3.4,-8.2,'strum',true,28,LEATHER(0x5a2a1a),1.1,0x15100c],
      [-6,-8.8,'strum',true,31,LEATHER(0x15151a),1.1,0x15100c],
      [6,-9,'typing',false,27,PLAIN(0xe8d8c0),1.1,0x8a4a2a],
      [0,-10.2,'drum',true,26,PLAIN(0x222,0x15151c),1.9,0x2b1d14]],
    crowdCols:[0xe8d8c0,0x6a8aaa,0xc8a090,0x8a6a6a],stickCols:[0xfff4c0,0xffe08a],phone:true,crowdPoses:['idle','wave','idle','peace'],
    extra:(root,B)=>{
      B(3.6,.8,2.8,0x2a2118,0,1.5,-10.2);
      B(.9,.9,.5,0x8a1a1a,0,2.3,-9.2,{ns:true});
      for(const [x,y,z] of[[-.8,2.7,-9.6],[.8,2.7,-9.6],[-1.5,2.4,-9.1],[1.5,2.4,-9.1]])B(.7,.35,.7,0xd8d8e0,x,y,z,{ns:true});
      for(const x of[-1.6,1.6]){glow(1,.04,1,0xd8b040,x,3.3,-10.6,root);B(.04,1.2,.04,0x888,x,2.8,-10.6,{ns:true})}
      for(const x of[-5,-2,2,5])B(1,1.4,.7,0x15151a,x,1.8,-10.8,{ns:true});
      B(2,.12,.6,0x15151a,6,2.1,-9.6,{ns:true});B(2,.7,.12,0x222,6,1.6,-9.8,{ns:true});
      B(.04,1.5,.04,0x666,0,1.9,-7,{ns:true});B(.12,.18,.12,0x222,0,2.7,-6.9,{ns:true});
      for(let i=0;i<7;i++){B(.04,2+rnd(),.04,0x888,-7+i*2.3,5.5,-7.2,{ns:true});glow(.3,.3,.3,0xffd890,-7+i*2.3,4.4+rnd()*.2,-7.2,root)}}});
  /* 🎪 야외 페스티벌: 노을 하늘의 해, 회전 관람차, 푸드트럭, 깃발과 풍선, 큰 사이드 스크린, 밴드와 댄서 */
  let wheelFn=null;
  build('cc_fest',{bg:0x4a2a5a,lights:[0xff8a4a,0x6ad8ff,0xff4a8a,0xffe08a,0x7aff9a],rate:5,confetti:true,floor:0x3a4a3a,env:{hemi:.75,sun:.3},fog:3,
    screen:scr('#ff8a4a','#6a3a9a','SUMMER FEST','야외 음악 페스티벌','#ffffff'),
    performers:[
      [0,-8.2,'sing',true,26,{top:0xf4f4f0,bottom:0x2a2a38,jacket:0x2a6aa8,tie:null,skirt:false,ribbon:null,shoe:0x222,cap:null},1.1,0xf0d890],
      [-3.2,-8.8,'strum',false,25,LEATHER(0xcc4a6a),1.1,0x2b1d14],
      [3.2,-8.8,'strum',true,27,LEATHER(0x2a8a6a),1.1,0x15100c],
      [-6,-9.2,'strum',true,29,LEATHER(0x15151a),1.1,0x15100c],
      [0,-10.2,'drum',true,26,PLAIN(0xff8a4a,0x15151c),1.9,0x2b1d14],
      [6,-9.2,'dance',false,24,IDOL(0xff6aa8,true,0xffffff),1.1,0xffb0d0]],
    crowdCols:[0xff8a4a,0xffe08a,0x6ad8ff,0xffffff,0xff6aa8,0x7aff9a],stickCols:[0xffe08a,0xff6aa8,0x6ad8ff,0x7aff9a],crowdPoses:['dance','wave','dance','peace','dance','wave'],
    tick:T=>{if(wheelFn)wheelFn(T)},
    extra:(root,B)=>{
      glow(5,5,.4,0xff9a4a,-16,9,-36,root);
      const wheel=new THREE.Group();wheel.position.set(17,8.5,-26);root.add(wheel);
      for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const car=glow(.8,.8,.5,[0xff4a8a,0xffd23f,0x6ad8ff,0x7aff9a][i%4],Math.cos(a)*6,Math.sin(a)*6,0,wheel);car.userData.a=a;box(6,.1,.1,0xcccccc,0,0,0,wheel,{ns:true}).rotation.z=a}
      B(.5,8.5,.5,0x999aa6,17,4.25,-26,{ns:true});B(.5,8.5,.5,0x999aa6,19,4.25,-26,{ns:true});
      wheelFn=T=>{wheel.rotation.z=T*.15;wheel.children.forEach(c=>{if(c.userData&&c.userData.a!==undefined)c.rotation.z=-T*.15})};
      for(const x of[-12.5,12.5])canvasPlane(3.6,6,180,300,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff8a4a');g.addColorStop(1,'#6a3a9a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 40px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('FEST',w/2,h*.45);c.fillText('LIVE',w/2,h*.6)},root,x,4.2,-8.6);
      for(const [x,col] of[[-15,0xe85a3a],[-18.5,0x3a8aa8]]){B(3.6,2.4,2,col,x,1.4,-4);B(3.8,.2,2.2,0xf4f0e0,x,2.7,-4,{ns:true});glow(1.6,.3,.05,0xffe08a,x,2.1,-2.96,root)}
      B(3,.9,2.8,0x2a2118,0,1.5,-10.2);B(.9,.9,.5,0x8a1a1a,0,2.3,-9.2,{ns:true});
      for(let i=0;i<10;i++){B(.05,3,.05,0x777,-9+i*2,4.8,2,{ns:true});B(1,.6,.04,[0xff6aa8,0xffd23f,0x6ad8ff,0x7aff9a][i%4],-8.5+i*2,6.1,2,{ns:true})}
      for(let i=0;i<14;i++)glow(.2,.2,.2,[0xffd23f,0xff4a6a,0x6ad8ff,0xffffff][i%4],-14+i*2.1,5.4+Math.sin(i)*.3,-2,root);
      for(let i=0;i<8;i++)glow(.6,.7,.6,[0xff6aa8,0xffd23f,0x6ad8ff][i%3],-8+i*2.3,7.5+(i%3)*.4,-4.5,root)
    }});
})();
