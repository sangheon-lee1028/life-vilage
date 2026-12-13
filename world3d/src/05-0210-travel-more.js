/* ===== 여행지 9곳 주변을 훨씬 더 채운다: 환영 간판 · 노점 · 캐리어 든 관광객 · 현지 탈것과 동물 =====
 * (05-0060-travel 의 기본 장면 + 05-0180-places-extra 의 상징물 위에 덧붙인다.) 여행을 온 것처럼 사람·가게·소품이 곳곳에 있다. */
const TOUR=(top,bottom,jacket)=>({top,bottom,jacket:jacket||null,tie:null,skirt:false,ribbon:null,shoe:0xf0f0f0,cap:null});
function welcomeSign(root,x,z,title,sub,bg,ry){canvasPlane(6,1.7,600,170,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(0,h-26,w,26);c.fillStyle='#fff';c.font="bold 62px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(title,w/2,66);c.font="28px 'Malgun Gothic',sans-serif";c.fillText(sub,w/2,134)},root,x,3.4,z,ry||0);box(.2,3.4,.2,0x6a5a4a,x-2.8,1.7,z-.1,root);box(.2,3.4,.2,0x6a5a4a,x+2.8,1.7,z-.1,root)}
function stall2(root,x,z,awn,good,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;root.add(g);
  box(2.6,1.1,1.2,0x8a6a3a,0,.55,0,g);box(2.8,.14,1.7,awn,0,2.5,.1,g,{ns:true});for(const dx of[-1.3,1.3])box(.1,2.4,.1,0x777,dx,1.2,.6,g,{ns:true});
  for(let i=0;i<5;i++)box(.34,.34,.34,good[i%good.length],-1+i*.5,1.28,0,g,{ns:true});return g}
const luggage=(root,x,z,c)=>{box(.6,.9,.4,c,x,.45,z,root);box(.4,.06,.06,0x222,x,.98,z,root,{ns:true});for(const dx of[-.2,.2])box(.08,.1,.08,0x222,x+dx,.04,z,root,{ns:true})};
function mover(root,build,fn,tick){const g=new THREE.Group();root.add(g);build(g);tick(T=>fn(g,T));return g}
/* ---- 한국: 한옥마을 시장길 ---- */
aug('travel_kr',(root,B,o,tick)=>{
  welcomeSign(root,-3,13.6,'韓屋 마을','Welcome to Korea','#7a2f2f');
  stall2(root,-14,-1,0xcc4a3a,[0xe8b04a,0xf4d8a0,0xcc4a4a],.4);stall2(root,13,5.6,0x2a5fa8,[0xf4f0e0,0xe8b04a,0x7ab87a],-.5);stall2(root,15,-5,0x3f9a4a,[0xff8fb8,0xffd23f],-.9);   // 호떡·떡·전통차 노점
  for(const [x,z] of[[-8,-2.4],[8,-2.2]]){box(1.6,.4,1.6,0x9a9a90,x,.2,z,root);box(1.2,.5,1.2,0xb8b4a8,x,.65,z,root)}   // 장독대
  box(5,.2,4,0x9a9a90,-14,.1,-9,root);box(4.6,.15,3.6,0x4a9ac8,-14,.15,-9,root,{ns:true});for(const [dx,dz] of[[-2,-1.6],[2,-1.6],[-2,1.6],[2,1.6]])box(.3,3,.3,0xc0392b,-14+dx,1.7,-9+dz,root);box(5.6,.4,4.6,0x4a4a52,-14,3.4,-9,root);meshIn(root,coneOf(3.8,1.6,4),0x4a4a52,-14,4.4,-9).rotation.y=Math.PI/4;   // 연못 정자
  for(const [x,z] of[[-13,-8.2],[-15,-9.8]])meshIn(root,cylOf(.6,.6,.06,10),0xff8fb8,x,.28,z,false);
  addNpc(o,0,0,0,{path:[[-9,3],[9,3],[9,0],[-9,0]],sp:1.1,d:2,age:24,male:false,outfit:{top:0xf06a8a,bottom:0x4a8ad8,jacket:null,tie:null,skirt:true,ribbon:null,shoe:0xeee}});
  addNpc(o,0,0,0,{path:[[8,2],[-8,2],[-8,-.6],[8,-.6]],sp:1.2,d:9,age:25,outfit:{top:0x2a5fa8,bottom:0xf4f0e0,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee}});
  addNpc(o,-6,5,.4,{pose:'wave',age:30,male:false,outfit:TOUR(0xf4a8c0,0x3a3f52)});luggage(root,-5,5.6,0x2a5fa8);
});
/* ---- 일본: 상점가 · 자판기 · 신칸센 ---- */
aug('travel_jp',(root,B,o,tick)=>{
  welcomeSign(root,4,13.6,'ようこそ 日本','Welcome to Japan','#b02a3a');
  // 라멘 포장마차 (노렌) + 자판기 줄
  stall2(root,-14,3,0xcc3a2a,[0xf4e8c0,0xe8b04a,0xcc4a4a],.6);canvasPlane(2.4,.5,240,50,(c,w,h)=>{c.fillStyle='#1a1a22';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText('ラーメン',w/2,36)},root,-14,2.9,3.6,.6);
  for(let i=0;i<4;i++){box(1,2,.8,[0xcc3a3a,0x2a5fa8,0xf2c230,0x2f9a5a][i],10+i*1.2,1,-4.4,root);glow(.7,1.1,.05,0xdff4ff,10+i*1.2,1.2,-3.98,root)}
  // 신칸센 (뒤쪽 고가를 달린다)
  box(46,.8,2,0x9a9aa2,0,6,-22,root);for(let i=0;i<24;i++)box(.5,6,.6,0x8a8a92,-22+i*2,3,-22,root,{ns:true});
  mover(root,g=>{for(let i=0;i<4;i++){box(5,1.5,1.6,0xf6f6f8,i*5.2,0,0,g);box(5,.3,1.65,0x2a5fa8,i*5.2,.1,0,g,{ns:true});box(4.4,.5,1.7,0x6ab0e8,i*5.2,.35,0,g,{ns:true})}box(2,1.2,1.4,0xf6f6f8,-1.8,-.1,0,g)},(g,T)=>{g.position.set(((T*12)%80)-40,7.2,-22)},tick);
  addNpc(o,0,0,0,{path:[[-10,2.6],[10,2.6],[10,.2],[-10,.2]],sp:1.2,d:1,age:24,male:false,outfit:{top:0xd04a6a,bottom:0xe8b04a,jacket:null,tie:null,skirt:true,ribbon:null,shoe:0xeee}});
  addNpc(o,-5,5,.3,{pose:'peace',age:23,male:false,outfit:TOUR(0xf4a8c0,0x3a3f52)});luggage(root,-6,5.6,0xcc4a4a);addNpc(o,8,5,-.5,{pose:'idle',age:30,outfit:TOUR(0x3a5a8a,0x3a3f52)});
});
/* ---- 중국: 야시장 · 용춤 ---- */
aug('travel_cn',(root,B,o,tick)=>{
  welcomeSign(root,-3,13.6,'欢迎 中国','Welcome to China','#b02a2a');
  stall2(root,-14,3,0xe0302a,[0xf4e8c0,0xffd23f,0xcc4a4a],.5);stall2(root,13,6,0xe0a030,[0xe8b04a,0xff8f6a],-.4);stall2(root,15,-3,0xcc2a2a,[0xf4f0e0,0xcc4a4a],-.9);
  for(const x of[-9,9]){box(1.4,1.1,1.4,0x9a9a90,x,.55,-3,root);box(1,1.5,1,0xb0b0a4,x,1.8,-3,root);box(.6,.6,.7,0xb0b0a4,x,2.8,-2.8,root)}   // 석사자
  // 용춤: 몸통이 꿈틀거리며 지나간다
  const segs=[];const dragon=new THREE.Group();root.add(dragon);for(let i=0;i<10;i++){segs.push(box(.9,.9,1.4,i===0?0xffd23f:i%2?0xe0302a:0xffb030,0,0,0,dragon))}box(.4,.4,.4,0x111,.3,.3,-.5,segs[0],{ns:true});
  tick(T=>{segs.forEach((s,i)=>{const t=T*1.4-i*.34;s.position.set(Math.sin(t)*9,1.1+Math.sin(t*3)*.3,Math.cos(t*.7)*2.4+5.4)});});
  addNpc(o,0,0,0,{path:[[-10,3.2],[10,3.2],[10,.4],[-10,.4]],sp:1.3,d:2,age:30,male:false,outfit:{top:0xc0392b,bottom:0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee}});
  addNpc(o,-7,5.4,.5,{pose:'wave',age:23,male:false,outfit:TOUR(0xf0e8d0,0x3a3f52)});luggage(root,-8,6,0x3f9a4a);
});
/* ---- 유럽: 광장 카페 · 트램 · 꽃시장 · 거리 악사 ---- */
aug('travel_eu',(root,B,o,tick)=>{
  welcomeSign(root,4,13.6,'BIENVENUE','Welcome to Europe','#2a4a7a');
  stall2(root,-15,0,0xf4a8c0,[0xff6a8a,0xffd23f,0x9be07a,0xb08aff],.3);stall2(root,14,-1,0x3f9a4a,[0xff6a8a,0xff8f3a,0xffd23f],-.4);   // 꽃시장
  for(const [x,z] of[[-4,8],[1,8.6],[6,8]]){B(.1,1,.1,0x555,x,.5,z,{ns:true});B(.08,.08,1.2,0x222,x,.7,z+.6,{ns:true});meshIn(root,cylOf(.35,.35,.08,10),0x222,x,.4,z-.2,false);meshIn(root,cylOf(.35,.35,.08,10),0x222,x,.4,z+1.2,false)}   // 세워둔 자전거
  const tram=mover(root,g=>{for(let i=0;i<2;i++){box(4,1.9,1.8,0xcc2f3f,i*4.2,0,0,g);box(3.4,.7,1.85,0xbfe8ff,i*4.2,.35,0,g,{ns:true})}},(g,T)=>{g.position.set(((T*5)%60)-30,1.1,-6.4)},tick);
  B(60,.05,.12,0x888,0,.1,-6.4,{ns:true});B(60,.05,.12,0x888,0,.1,-5.6,{ns:true});
  addNpc(o,9,3.2,-1.2,{pose:'sing',age:30,outfit:{top:0xf0f0f0,bottom:0x1a1a22,jacket:0x1a1a22,tie:0xcc2f3f,skirt:false,ribbon:null,shoe:0x222}});
  addNpc(o,0,0,0,{path:[[-8,4.4],[8,4.4],[8,-3.4],[-8,-3.4]],sp:1.1,d:1,age:25,male:false,outfit:TOUR(0xf4a8c0,0x7a5a8a)});luggage(root,2,6.4,0xcc4a4a);luggage(root,2.8,6.5,0x2a5fa8);
});
/* ---- 이집트: 시장 · 낙타 행렬 · 오벨리스크 ---- */
aug('travel_eg',(root,B,o,tick)=>{
  welcomeSign(root,-3,13.6,'مرحبا مصر','Welcome to Egypt','#a8782a');
  stall2(root,-13,5,0xcc4a3a,[0xcc4a4a,0x4a7acc,0xe0b04a],.5);stall2(root,13,3,0x2f8a8a,[0xf4e8c0,0xe0b04a,0x4a7acc],-.5);
  for(const [x,c] of[[-12,0xd04a4a],[-10.6,0x2a7ac8],[-9.2,0xe0b04a]])B(2,.06,3,c,x,.06,7.4,{ns:true});   // 카펫
  B(1,9,1,0xd8b868,-15,4.5,-5);meshIn(root,coneOf(.7,1.4,4),0xd8b868,-15,9.7,-5);   // 오벨리스크
  for(let i=0;i<3;i++){const cm=new THREE.Group();root.add(cm);box(2.2,1.2,1,0xc89a5a,0,1.9,0,cm);box(.6,1.4,.6,0xc89a5a,1.1,2.5,0,cm);box(.9,.5,.6,0xc89a5a,1.5,3.2,0,cm);box(.7,.7,.7,0xb88a4a,-.3,2.8,0,cm);for(const x of[-.8,.8])for(const z of[-.3,.3])box(.25,1.5,.25,0xb88a4a,x,.75,z,cm);cm.userData.i=i}
  const camels=root.children.filter(c=>c.userData&&c.userData.i!==undefined);
  tick(T=>camels.forEach(c=>{const i=c.userData.i;c.position.set(((T*1.1+i*3.4)%34)-17,Math.abs(Math.sin(T*3+i))*.08,12.6);c.rotation.y=0}));
  const ns=new THREE.Mesh(geo(60,.1,5),mat(0x4aa8e8));ns.position.set(0,.02,-26);root.add(ns);
  addNpc(o,0,0,0,{path:[[-9,5],[9,5],[9,-1],[-9,-1]],sp:1.1,d:7,age:30,male:false,outfit:{top:0xf4f0d8,bottom:0xd8c090,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xaa8a5a}});luggage(root,-7,4.6,0x8a5a2b);
});
/* ---- 미국: 핫도그 · 버스 · 자유의 여신상 · 전광판 거리 ---- */
aug('travel_us',(root,B,o,tick)=>{
  welcomeSign(root,-3,16.2,'NEW YORK','Welcome to the USA','#1a2a5a');
  stall2(root,-13,-2.6,0xcc3a2a,[0xe8b04a,0xcc4a4a,0xf4e8c0],.0);stall2(root,14,-2.4,0x2a5fa8,[0xf4f0e0,0xe0b04a],.0);
  B(.5,2.4,.5,0x2f9a5a,22,1.2,-18);box(1.6,3,1.2,0x4aaa8a,22,4.2,-18,root);box(.5,2.2,.5,0x4aaa8a,22.9,6.2,-18,root);glow(.5,.7,.5,0xffd23f,22.9,7.7,-18,root);for(let i=0;i<5;i++)box(.18,.9,.18,0x4aaa8a,21.2+i*.4,5.8,-17.6,root,{ns:true});
  const bus=mover(root,g=>{box(6,1.6,1.8,0xf2a030,0,0,0,g);box(5.6,.6,1.85,0xbfe8ff,0,.5,0,g,{ns:true});for(const x of[-2,2])box(.8,.7,.3,0x222,x,-.9,.9,g,{ns:true})},(g,T)=>{g.position.set(24-((T*4.4)%60),1.1,6)},tick);
  for(const [x,z] of[[-8,-3.4],[8,-3.4]]){box(.3,2.4,.3,0x555,x,1.2,z,root);box(1.6,.7,.1,0x2a8a3a,x,2.6,z,root)}
  addNpc(o,0,0,0,{path:[[-9,-3.5],[9,-3.5],[9,9.5],[-9,9.5]],sp:1.5,d:6,age:28,outfit:TOUR(0xe0a030,0x3a3f52)});luggage(root,-7,-4.4,0x2a2a32);
});
/* ---- 러시아: 크리스마스 시장 · 스케이트장 ---- */
aug('travel_ru',(root,B,o,tick)=>{
  welcomeSign(root,4,13.6,'ДОБРО ПОЖАЛОВАТЬ','Welcome to Russia','#7a1f2f');
  stall2(root,-14,0,0xc0392b,[0xc0392b,0xffd23f,0x2a5fa8,0x3f9a4a],.4);stall2(root,14,1,0x2f6f3a,[0xc0392b,0xf4f0e0],-.5);   // 마트료시카 가게
  meshIn(root,cylOf(.3,.3,.06,10),0xffffff,-6,.1,2,false);   // 장식
  const rink=new THREE.Mesh(geo(10,.1,6),mat(0xbfe4ff));rink.position.set(9,.06,-5);root.add(rink);box(10.6,.3,.3,0xc0392b,9,.2,-8.1,root);box(10.6,.3,.3,0xc0392b,9,.2,-1.9,root);box(.3,.3,6.2,0xc0392b,3.7,.2,-5,root);box(.3,.3,6.2,0xc0392b,14.3,.2,-5,root);
  for(let i=0;i<4;i++)meshIn(root,coneOf(2.6-i*.5,1.4,8),0x2f6f3a,-7,1.4+i*.9,6);glow(.4,.4,.4,0xffd23f,-7,5.4,6,root);   // 크리스마스 트리
  addNpc(o,0,0,0,{path:[[5,-3],[13,-3],[13,-7],[5,-7]],sp:2.8,d:2,age:20,male:false,outfit:{top:0xf06a8a,bottom:0x3a3f52,jacket:null,tie:null,skirt:true,ribbon:null,shoe:0xeee}});
  addNpc(o,0,0,0,{path:[[13,-6.6],[5,-6.6],[5,-3.4],[13,-3.4]],sp:2.4,d:6,age:24,outfit:{top:0x2a5fa8,bottom:0x3a3f52,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee}});
  addNpc(o,-4,5.2,.5,{pose:'wave',age:30,male:false,outfit:TOUR(0xc0392b,0x3a3f52,0x6a2a2a)});luggage(root,-5.4,5.8,0x2a5fa8);
});
/* ---- 브라질: 해변 키오스크 · 서핑 · 컬러풀한 언덕 마을 · 케이블카 ---- */
aug('travel_br',(root,B,o,tick)=>{
  welcomeSign(root,4,12,'BEM-VINDO','Welcome to Brazil','#1f7a3a');
  for(let i=0;i<16;i++){const x=-20+(i%8)*5.4+rand(-.6,.6),z=-24+Math.floor(i/8)*5,h=2+Math.random()*2;box(3,h,3,[0xff6a8a,0xffd23f,0x4aa8e8,0x9be07a,0xff8f3a,0xb08aff][i%6],x,h/2+4.8,z,root)}   // 언덕 위 컬러풀한 집들
  for(const [x,c] of[[-4,0xff6a8a],[-2.4,0xffd23f],[-.8,0x4aa8e8]]){box(.3,2.2,.9,c,x,1.1,6.6,root);box(.3,.2,.9,0xffffff,x,1.9,6.6,root,{ns:true})}   // 서프보드
  box(3,1.2,2,0xe0b04a,12,.6,8);box(3.4,.2,2.4,0xcc4a4a,12,1.9,8);box(.1,1.4,.1,0x777,10.6,1.2,8.9,root,{ns:true});box(.1,1.4,.1,0x777,13.4,1.2,8.9,root,{ns:true});   // 코코넛 키오스크
  const gondola=mover(root,g=>{box(1.4,1,1.1,0xff8f3a,0,0,0,g);box(1.2,.5,1.15,0xbfe8ff,0,.2,0,g,{ns:true});box(.05,3,.05,0x333,0,1.6,0,g,{ns:true})},(g,T)=>{const k=(T*.06)%1;g.position.set(-14+k*28,9+Math.sin(k*3)*.2-k*2.4,-12)},tick);
  box(34,.06,.06,0x333,0,10,-12,root,{ns:true});
  addNpc(o,0,0,0,{path:[[-9,5.4],[9,5.4],[9,1.4],[-9,1.4]],sp:1.1,d:5,age:24,male:false,outfit:{top:0xffd23f,bottom:0x2a8a3a,jacket:null,tie:null,skirt:true,ribbon:null,shoe:0xeee}});
  addNpc(o,6,3.6,-.6,{pose:'wave',age:27,outfit:{top:0xff8f3a,bottom:0x2a5fa8,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee}});
});
/* ---- 호주: 페리 · 서퍼 · 야외 바비큐 · 코알라 ---- */
aug('travel_au',(root,B,o,tick)=>{
  welcomeSign(root,4,12,"G'DAY",'Welcome to Australia','#1a5a8a');
  box(3,1.1,1,0x333,-12,.55,6);glow(2.4,.1,.8,0xff5a2a,-12,1.15,6,root);for(let i=0;i<5;i++)box(.5,.18,.4,[0x8a4a2a,0xcc4a4a][i%2],-12.8+i*.4,1.25,6,root,{ns:true});   // 바비큐 그릴
  for(const [x,z] of[[-15,4],[14,5]]){box(.5,2.2,.5,0x7a5232,x,1.1,z,root);box(1,.5,1,0xc8c8c0,x,2.6,z,root);box(.5,.6,.5,0x9a9aa0,x,2.5,z+.55,root,{ns:true})}   // 나무 위 코알라
  const ferry=mover(root,g=>{box(5,1,1.8,0x2a5fa8,0,.2,0,g);box(3.4,.8,1.7,0xf6f6f6,0,.9,0,g);box(1.2,.6,1.2,0xf6f6f6,-.5,1.6,0,g)},(g,T)=>{g.position.set(22-((T*2.2)%50),.12+Math.sin(T*1.4)*.05,-15.6)},tick);
  const surf=box(.2,.2,1,0xffd23f,0,.2,-6,root,{ns:true});tick(T=>{surf.position.set(Math.sin(T*.7)*8,.18+Math.sin(T*2.4)*.05,-9)});
  addNpc(o,0,0,0,{path:[[-9,4.6],[9,4.6],[9,-.4],[-9,-.4]],sp:1.2,d:3,age:26,outfit:{top:0xffd23f,bottom:0x2a8a5a,jacket:null,tie:null,skirt:false,ribbon:null,shoe:0xeee}});
  addNpc(o,-6,5.4,.5,{pose:'wave',age:25,male:false,outfit:TOUR(0xf4a8c0,0x3a3f52)});luggage(root,-7.2,6,0x3f9a4a);
});
/* 주변이 더 보이도록 여행지 카메라를 조금 뒤로 뺀다 */
for(const k of Object.keys(SCENES)){if(!k.startsWith('travel_'))continue;const c=SCENES[k].cam,l=c.look;SCENES[k].cam={pos:c.pos.map((v,i)=>l[i]+(v-l[i])*1.28),look:l}}
