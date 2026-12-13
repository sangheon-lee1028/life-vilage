/* ===== 증권사 트레이딩 룸 (금융인 전용 장면) =====
 * 큰 전광판의 지수 차트가 계속 움직이고, 20초마다 폭락(서킷브레이커 경보)이 한 번 지나간다.
 * 책상마다 모니터가 여러 대, 서서 전화를 받는 트레이더, 도시별 시계, 흐르는 시세 띠가 있다. */
(function(){
  const PI=Math.PI;
  const OUT=(t,b,j)=>({top:t,bottom:b||0x2a2a38,jacket:j||null,tie:0x7a1f2b,skirt:false,ribbon:null,shoe:0xeee,cap:null});
  const {root,B,o}=homeScene('trading_floor',16,11,5.2,0x34405a,0x2a3a58,0x121c34,'carpet',null,{stand:{x:-1.4,y:0,z:3.4,yaw:PI},sit:{x:-1.4,y:0,z:3.4,yaw:PI}},{pos:[10,6.6,8.2],look:[0,1.3,-.8]},{hemi:.95,sun:.25},0x141c2a);
  const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0x000000,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};
  const cyl=(r,h,n)=>new THREE.CylinderGeometry(r,r,h,n||14);
  /* 큰 전광판: 지수 차트(움직임) + 시세 띠 */
  B(9.2,3.6,.25,0x05070c,0,3.2,-5.3);
  const cv=document.createElement('canvas');cv.width=920;cv.height=360;const cx2=cv.getContext('2d');const tex=new THREE.CanvasTexture(cv);
  const board=new THREE.Mesh(new THREE.PlaneGeometry(9.0,3.5),new THREE.MeshBasicMaterial({map:tex}));board.position.set(0,3.2,-5.16);root.add(board);
  const N=96;const hist=[];let val=2680;for(let i=0;i<N;i++){val+=Math.sin(i*.35)*6+((i*37)%11-5);hist.push(val)}
  let last=-9,crashT=0;
  const draw=(T)=>{
    const ph=T%22,crash=ph>15&&ph<21;
    if(T-last<.2)return;last=T;
    const d=crash?-(18+Math.random()*10):(Math.sin(T*.9)*5+((Math.random()-.45)*9));
    hist.push(hist[hist.length-1]+d);hist.shift();
    const W=cv.width,H=cv.height;cx2.fillStyle=crash?'#1a0608':'#060b14';cx2.fillRect(0,0,W,H);
    cx2.strokeStyle='rgba(120,160,220,.15)';cx2.lineWidth=1;for(let i=0;i<W;i+=46){cx2.beginPath();cx2.moveTo(i,40);cx2.lineTo(i,H-50);cx2.stroke()}for(let j=60;j<H-50;j+=46){cx2.beginPath();cx2.moveTo(0,j);cx2.lineTo(W,j);cx2.stroke()}
    const mn=Math.min(...hist),mx=Math.max(...hist),rng=Math.max(20,mx-mn);
    cx2.lineWidth=4;cx2.beginPath();hist.forEach((v,i)=>{const x=i/(N-1)*W,y=H-60-(v-mn)/rng*(H-130);i?cx2.lineTo(x,y):cx2.moveTo(x,y)});cx2.strokeStyle=crash?'#4a8aff':(hist[N-1]>=hist[0]?'#ff4a5a':'#4a8aff');cx2.stroke();
    cx2.lineTo(W,H-50);cx2.lineTo(0,H-50);cx2.closePath();cx2.fillStyle=crash?'rgba(74,138,255,.18)':'rgba(255,74,90,.14)';cx2.fill();
    const cur=hist[N-1],chg=cur-hist[0];
    cx2.fillStyle='#fff';cx2.font="bold 38px 'Malgun Gothic',sans-serif";cx2.textAlign='left';cx2.fillText('KOSPI  '+cur.toFixed(2),24,48);
    cx2.fillStyle=chg>=0?'#ff4a5a':'#4a8aff';cx2.font="bold 30px 'Malgun Gothic',sans-serif";cx2.fillText((chg>=0?'▲ ':'▼ ')+Math.abs(chg).toFixed(2),400,48);
    if(crash){const on=Math.sin(T*10)>0;cx2.fillStyle=on?'#ff2a2a':'#7a0a0a';cx2.fillRect(560,10,350,50);cx2.fillStyle='#fff';cx2.font="bold 30px 'Malgun Gothic',sans-serif";cx2.fillText('서킷브레이커 발동',580,46)}
    cx2.fillStyle='#10192a';cx2.fillRect(0,H-44,W,44);cx2.font="22px 'Malgun Gothic',sans-serif";const tk=['삼성전자 ▲1.8%','SK하이닉스 ▲2.4%','현대차 ▼0.6%','NAVER ▲0.9%','셀트리온 ▼1.2%','카카오 ▲3.1%','비트코인 ▲4.2%','원/달러 1,342.5'];let tx=-((T*90)%1400);for(let r=0;r<3;r++)for(let k=0;k<tk.length;k++){cx2.fillStyle=tk[k].includes('▲')?'#ff6a7a':tk[k].includes('▼')?'#6a9aff':'#ddd';cx2.fillText(tk[k],tx,H-14);tx+=tk[k].length*20+60}
    tex.needsUpdate=true;
  };
  draw(0);
  /* 옆 화면: 세계 시계와 환율 */
  for(const x of[-5.6,-3.6,3.6,5.6])B(1.4,.9,.1,0x05070c,x,3.7,-5.3);
  for(const [x,city,tm,col] of[[-5.6,'서울','09:41','#ffd23f'],[-3.6,'도쿄','09:41','#7ad8ff'],[3.6,'런던','00:41','#7aff9a'],[5.6,'뉴욕','19:41','#ff8ad8']])canvasPlane(1.3,.8,260,160,(c,w,h)=>{c.fillStyle='#070d18';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText(city,w/2,50);c.fillStyle=col;c.font="bold 44px 'Malgun Gothic',sans-serif";c.fillText(tm,w/2,112)},root,x,3.7,-5.19);
  B(16,1.0,.2,0x0e1628,0,.5,-5.4);glow(15.6,.06,.06,0x2a8aff,0,1.05,-5.3,root);
  canvasPlane(3.6,.6,360,60,(c,w,h)=>{c.fillStyle='#0a1830';c.fillRect(0,0,w,h);c.fillStyle='#ffd88a';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText('TRADING ROOM',w/2,h/2)},root,0,5.0,-5.2);
  /* 트레이딩 데스크 2줄: 모니터 여러 대 + 의자 + 서 있는 트레이더 */
  const scr=[];
  for(const [z,n] of[[-1.8,5],[.6,5]])for(let i=0;i<n;i++){const x=-5.2+i*2.6;
    B(2.0,.1,.9,0x2a303c,x,1.0,z);B(.1,.95,.8,0x161a22,x-.9,.5,z,{ns:true});B(.1,.95,.8,0x161a22,x+.9,.5,z,{ns:true});
    for(let m=0;m<3;m++){const mx=x-.62+m*.62;B(.58,.4,.04,0x05070c,mx,1.5,z-.3,{ns:true});B(.04,.4,.04,0x3a3a44,mx,1.22,z-.3,{ns:true});const gl=glow(.52,.34,.02,[0x1a4a8a,0x1a6a3a,0x6a1a2a][(i+m)%3],mx,1.5,z-.27,root);scr.push(gl)}
    B(.5,.04,.2,0x1a1a20,x,1.07,z+.1,{ns:true});M(cyl(.045,.1,8),0xf4ecdc,x+.75,1.1,z+.2);B(.12,.08,.2,0x2a2a30,x-.7,1.09,z+.2,{ns:true});
    B(.54,.08,.54,0x2a2e3a,x,.5,z+.8);B(.54,.5,.07,0x2a2e3a,x,.82,z+1.06,{ns:true});for(const dx of[-.22,.22])for(const dz of[-.22,.22])B(.05,.48,.05,0x16181e,x+dx,.24,z+.8+dz,{ns:true});
    if((i+(z>0?1:0))%2===0)addNpc(o,x,z+.8,PI,{job:'금융인',pose:'study',age:26+(i*3)%9,male:(i+(z>0?1:0))%3!==1,outfit:OUT([0xe8e8ec,0xf4f4f6,0xcfe0f0][i%3],0x1a1a28,[0x2a2a38,null,0x3a4a6a][i%3])});
  }
  addNpc(o,2.6,2.6,PI*1.1,{job:'금융인',pose:'wave',age:30,male:true,outfit:OUT(0xf4f4f6,0x1a1a28,0x2a2a38)});addNpc(o,-4.2,2.4,PI*.9,{job:'금융인',pose:'wave',age:28,male:false,outfit:OUT(0xe8e8ec,0x1a1a28,0x3a3a4a)});addNpc(o,5.2,3.0,PI,{job:'금융인',pose:'idle',age:34,male:true,outfit:OUT(0xcfe0f0,0x1a1a28,0x2a2a38)});
  /* 유리 회의실 구석, 커피 머신, 경보등, 천장 조명 */
  B(3.2,2.6,.08,0x7ad8ff,6.4,1.5,-3.2).material=new THREE.MeshLambertMaterial({color:0x7ad8ff,transparent:true,opacity:.18});B(.08,2.6,2.4,0x7ad8ff,4.8,1.5,-4.2).material=new THREE.MeshLambertMaterial({color:0x7ad8ff,transparent:true,opacity:.18});B(2.0,.1,1.0,0x3a3a44,6.4,.8,-4.4);
  B(.7,1.2,.6,0x2a2a32,-7.2,.6,-4.6);M(cyl(.1,.12,10),0xf4ecdc,-7.2,1.26,-4.5);
  const alarm=glow(.4,.3,.4,0xff2a2a,7.4,4.3,-5.0,root);alarm.visible=false;
  for(const x of[-4,0,4])for(const z of[-2.4,.6])glow(2.4,.06,.4,0xcfe0ff,x,4.9,z,root);
  M(new THREE.CylinderGeometry(.3,.3,.9,14),0x3a8a4a,-7.4,.45,4.2);
  o.tick=(T)=>{draw(T);const ph=T%22,crash=ph>15&&ph<21;alarm.visible=crash&&Math.sin(T*10)>0};
})();
