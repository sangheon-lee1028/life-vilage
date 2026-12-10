/* ===== 주식 장면: 모니터에 차트가 떠 있는 방 (상승=빨강 · 하락=파랑, 한국식) ===== */
function candleCanvas(up,seed){
  return (c,w,h)=>{c.fillStyle='#0c1118';c.fillRect(0,0,w,h);c.strokeStyle='#1e2a38';c.lineWidth=1;for(let i=1;i<6;i++){c.beginPath();c.moveTo(0,i*h/6);c.lineTo(w,i*h/6);c.stroke()}
    let y=up?h*.8:h*.2;const n=22,dx=w/n;
    for(let i=0;i<n;i++){const d=(up?-1:1)*(h*.03)+((Math.sin(i*2.3+seed)+Math.cos(i*1.1))*h*.018);const y2=y+d;const col=y2<y?'#ff4a4a':'#4a8aff';c.fillStyle=col;c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(i*dx+dx/2,Math.min(y,y2)-h*.03);c.lineTo(i*dx+dx/2,Math.max(y,y2)+h*.03);c.stroke();c.fillRect(i*dx+dx*.2,Math.min(y,y2),dx*.6,Math.max(5,Math.abs(y2-y)));y=Math.max(h*.1,Math.min(h*.9,y2))}
    c.fillStyle=up?'#ff4a4a':'#4a8aff';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText(up?'▲ +12.4%':'▼ -12.7%',16,38)};
}
function stockRoom(key,up,pose){
  const {root,B,o}=homeScene(key,11,8,3.8,0x5a5048,0x6a6460,0x3a342e,'wood',null,{sit:{x:0,y:0,z:1.4,yaw:Math.PI},stand:{x:0,y:0,z:1.4,yaw:Math.PI},bed:{x:-3,y:.96,z:-1}},{pos:[5.2,4.2,5.4],look:[0,1.2,-.4]},{hemi:.4,sun:.1},0x1a1a22);
  B(4.6,.14,1.7,0x3a3a42,0,1.0,-1.5);for(const dx of[-2.1,2.1])B(.14,1,.14,0x222,dx,.5,-1.5,{ns:true});
  const col=up?0xff4a4a:0x4a8aff;
  for(const [x,sd] of[[-1.5,1],[0,5],[1.5,9]]){B(1.3,.9,.08,0x15151c,x,1.78,-1.9);const sc=canvasPlane(1.16,.76,300,200,candleCanvas(up,sd),root,x,1.78,-1.85);B(.14,.3,.14,0x222,x,1.25,-1.9,{ns:true})}
  const gl=new THREE.PointLight(col,.8,10);gl.position.set(0,1.8,-.8);root.add(gl);
  B(.4,.3,.5,0x2a2a32,2.2,1.2,-1.1,{ns:true});glow(.32,.02,.4,0xffd23f,2.2,1.36,-1.1,root);
  B(.4,.06,.3,0xf4f0e0,-2,1.1,-1.1,{ns:true});B(.14,.14,.14,0xe8e8e8,-2.4,1.15,-1.2,{ns:true});   // 메모 · 컵
  B(.9,.9,.5,0x2a2a32,-4.4,.45,-3);   // 서랍
  B(.9,.12,.9,0x3a3a44,0,.5,1.4);B(.9,.9,.12,0x3a3a44,0,1,1.9);B(.12,.5,.12,0x666,0,.25,1.4,{ns:true});   // 의자
  const ph=glow(.3,.04,.5,col,2.6,1.1,-.6,root);
  o.tick=(T)=>{gl.intensity=.6+Math.sin(T*3)*.15;setC(ph,Math.sin(T*2)>0?col:0x222222)};
  if(up){for(let i=0;i<5;i++)B(.2,.2,.2,[0xff4a4a,0xffd23f][i%2],-2+i*1,3.2,-3.4,{ns:true})}
  return o}
stockRoom('stock_up',true);
stockRoom('stock_down',false);
