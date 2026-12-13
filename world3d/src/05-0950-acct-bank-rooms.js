/* ===== 회계·세무사 · 금융인 전용 장면 3곳 =====
 * audit_site 감사 현장(서류 상자 · 계산기 · 대차대조표) · tax_office 세무서 창구(번호표 · 호출 전광판) · bank_branch 은행 영업점(창구 · ATM · 금고 · VIP 상담실) */
(function(){
  const PI=Math.PI;
  const OUT=(t,b,j,tie)=>({top:t,bottom:b||0x2a2a38,jacket:j||null,tie:tie||null,skirt:false,ribbon:null,shoe:0xeee,cap:null});
  const mk=(root,B)=>{
    const M=(geo,c,x,y,z,em,op)=>{const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:c,emissive:em||0x000000,transparent:op!=null,opacity:op!=null?op:1}));m.position.set(x,y,z);root.add(m);return m};
    const cyl=(r,h,n)=>new THREE.CylinderGeometry(r,r,h,n||16),sph=r=>new THREE.SphereGeometry(r,14,10);
    const plant=(x,z,s)=>{s=s||1;M(cyl(.22*s,.36*s,12),0xb8683a,x,.18*s,z);M(sph(.38*s),0x3a8a4a,x,.66*s,z);M(sph(.27*s),0x4aa05a,x+.15*s,.95*s,z+.04*s)};
    const clock=(x,y,z,ry)=>canvasPlane(.7,.7,140,140,(c,w,h)=>{c.fillStyle='#fff';c.beginPath();c.arc(w/2,h/2,w/2-4,0,PI*2);c.fill();c.strokeStyle='#333';c.lineWidth=6;c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w/2,h*.22);c.stroke();c.beginPath();c.moveTo(w/2,h/2);c.lineTo(w*.7,h*.6);c.stroke()},root,x,y,z,ry);
    const sign=(x,y,z,w,h,txt,bg,fg,ry,fs)=>canvasPlane(w,h,Math.round(w*110),Math.round(h*110),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(6,6,cw-12,ch-12);c.fillStyle=fg;c.font="bold "+(fs||Math.round(ch*.46))+"px 'Malgun Gothic',sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(txt,cw/2,ch/2)},root,x,y,z,ry);
    const poster=(x,y,z,w,h,title,lines,bg,fg,ry)=>{B(ry?.04:w+.1,h+.1,ry?w+.1:.04,0x3a3a40,x,y,z,{ns:true});return canvasPlane(w,h,Math.round(w*120),Math.round(h*120),(c,cw,ch)=>{c.fillStyle=bg;c.fillRect(0,0,cw,ch);c.fillStyle=fg;c.font="bold "+Math.round(cw*.1)+"px 'Malgun Gothic',sans-serif";c.textAlign='center';c.fillText(title,cw/2,ch*.18);c.font=Math.round(cw*.075)+"px 'Malgun Gothic',sans-serif";c.fillStyle='#444';lines.forEach((t,i)=>c.fillText(t,cw/2,ch*.34+i*ch*.15))},root,x+(ry>0?.03:ry<0?-.03:0),y,z+(ry?0:.03),ry)};
    const chair=(x,z,c,ry)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;root.add(g);const bx=(w,h,d,cc,px,py,pz)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:cc}));m.position.set(px,py,pz);g.add(m)};bx(.54,.08,.54,c,0,.5,0);bx(.54,.5,.07,c,0,.82,.27);for(const dx of[-.22,.22])for(const dz of[-.22,.22])bx(.05,.48,.05,0x2a2a30,dx,.24,dz)};
    return {M,cyl,sph,plant,clock,sign,poster,chair};
  };
  const SP=(x,z)=>({stand:{x,y:0,z,yaw:PI},sit:{x,y:0,z,yaw:PI}});
  const board=(w,h,cw,ch,draw)=>{const cv=document.createElement('canvas');cv.width=cw;cv.height=ch;const c=cv.getContext('2d');const tex=new THREE.CanvasTexture(cv);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));return {m,upd:(T)=>{draw(c,cw,ch,T);tex.needsUpdate=true}}};

  /* 🧾 감사 현장 (14x10x4.2) */
  (function(){
    const {root,B,o}=homeScene('audit_site',14,10,4.2,0x8a8e96,0xece6da,0x8a8a92,'carpet',null,SP(-1.8,3.0),{pos:[8.6,5.8,7.6],look:[0,1.2,-.8]},{hemi:.85,sun:.35},0xe4dfd2);
    const {M,cyl,sph,plant,clock,sign,poster,chair}=mk(root,B);
    /* 벽: 대차대조표 화이트보드, 경고 표지, 창문, 시계 */
    B(5.4,2.2,.1,0xf4f4f0,0,2.4,-4.36);B(5.6,.1,.12,0x8a8a92,0,1.28,-4.34,{ns:true});
    canvasPlane(5.2,2.0,780,300,(c,w,h)=>{c.fillStyle='#fdfdfa';c.fillRect(0,0,w,h);c.strokeStyle='#223';c.lineWidth=3;c.strokeRect(14,14,w-28,h-28);c.fillStyle='#1a3a8a';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('대차대조표  2024.12.31',30,56);c.font="22px 'Malgun Gothic',sans-serif";c.fillStyle='#333';[['유동자산','12,480'],['비유동자산','34,210'],['부채','21,950'],['자본','24,740']].forEach((r,i)=>{c.fillText(r[0],40,100+i*38);c.textAlign='right';c.fillText(r[1]+' 백만원',360,100+i*38);c.textAlign='left'});c.strokeStyle='#d83a3a';c.lineWidth=4;c.beginPath();c.arc(560,150,50,0,PI*2);c.stroke();c.fillStyle='#d83a3a';c.font="bold 22px 'Malgun Gothic',sans-serif";c.fillText('차이 확인!',500,160);c.fillStyle='#223';c.fillText('→ 3월 거래 재확인',470,230)},root,0,2.4,-4.29);
    sign(-4.6,3.2,-4.3,2.8,.6,'감사 진행 중 · 관계자 외 출입금지','#b02a2a','#ffffff');
    clock(4.6,3.0,-4.34);poster(-6.88,2.2,2.6,1.1,1.4,'회계 기준',['정확하게','독립적으로','증거로 말하기'],'#fffbe8','#1a3a8a',PI/2);
    for(const z of[-3,.2]){B(.12,1.5,1.4,0xf4f4f0,-6.92,2.3,z);B(.14,1.3,1.2,0xcfe8ff,-6.88,2.3,z,{ns:true})}
    /* 서류 상자 더미 (연도 라벨) */
    for(let c=0;c<4;c++)for(let r=0;r<3;r++){B(.8,.55,.6,0xe8dcc0,5.3-(c%2)*.1,.3+r*.58,-3.5+c*.95);canvasPlane(.5,.2,100,40,(cx,w,h)=>{cx.fillStyle='#fff';cx.fillRect(0,0,w,h);cx.fillStyle='#1a3a8a';cx.font="bold 24px sans-serif";cx.textAlign='center';cx.textBaseline='middle';cx.fillText(String(2019+c+r%2),w/2,h/2)},root,5.3-(c%2)*.1-.42,.3+r*.58,-3.5+c*.95,-PI/2)}
    B(1.6,1.4,.5,0x8a8e96,-6.4,.7,-3.3);for(let k=0;k<4;k++){B(1.5,.3,.04,0x6a6e76,-6.4,.3+k*.32,-3.03,{ns:true});M(cyl(.03,.12,6),0xdddddd,-6.4,.3+k*.32,-3.0)}
    /* 중앙 감사 테이블: 서류 탑 · 계산기 · 노트북 */
    B(5.4,.12,1.7,0x8a6a40,0,.95,-.6);for(const dx of[-2.4,2.4])B(.14,.95,1.5,0x5a4020,dx,.47,-.6,{ns:true});
    for(let k=0;k<6;k++)B(.5,.04+k*.06,.4,0xfafaf8,-2+k*.1,1.05+k*.03,-.9,{ns:true});for(let k=0;k<5;k++)B(.5,.18+((k*5)%3)*.06,.4,[0xfafaf8,0xf4e8c0][k%2],-1.5+k*.55,1.18,-.3,{ns:true});
    for(const x of[-2.1,.4,2.0]){B(.36,.5,.04,0x2a2a32,x,1.3,-.9,{ns:true});B(.36,.04,.28,0x2a2a32,x,1.03,-.75,{ns:true});glow(.32,.4,.02,0x7ad8ff,x,1.3,-.88,root);B(.2,.05,.26,0x2a2a30,x+.5,1.04,-.4,{ns:true});glow(.14,.03,.06,0x7aff9a,x+.5,1.09,-.5,root)}
    for(let k=0;k<4;k++)M(cyl(.055,.1,8),[0xf4ecdc,0xe8c0c8][k%2],-1.2+k*1.1,1.06,-.2);
    const seat=(x,z,ry)=>chair(x,z,0x4a5a6a,ry);for(const x of[-2,-.4,1.2,2.6])seat(x,.55,0);for(const x of[-1.4,1.0])seat(x,-1.75,PI);
    addNpc(o,-2,.55,PI,{job:'회계·세무사',pose:'study',age:29,male:false,outfit:OUT(0xf4f4f6,0x1a1a28,0x2a3a5a)});addNpc(o,1.2,.55,PI,{job:'회계·세무사',pose:'study',age:34,male:true,outfit:OUT(0xcfe0f0,0x1a1a28,0x3a3a4a,0x2a3a6a)});
    addNpc(o,3.2,-1.4,-PI*.7,{pose:'idle',age:48,male:true,outfit:OUT(0xe8e8ec,0x1a1a28,0x4a4a58,0x7a1f2b)});
    /* 복합기(종이가 나오는) + 정수기 */
    B(1.2,.9,.8,0xe8eef4,-3.6,.45,-3.7);B(1.0,.08,.7,0x2a2a32,-3.6,.95,-3.7,{ns:true});const paper=B(.5,.02,.36,0xffffff,-3.6,1.0,-3.4,{ns:true});glow(.5,.04,.04,0x7aff9a,-3.1,.8,-3.3,root);
    B(.5,1.0,.5,0xe8e8ec,6.2,.5,3.2);M(cyl(.18,.38,14),0x9fd8ff,6.2,1.2,3.2,0x3a6a8a,.7);
    plant(-6.3,3.8,1.2);plant(6.2,-4.0,1.1);
    for(const x of[-3.4,0,3.4])for(const z of[-2,1.4])glow(2.2,.07,.4,0xfafcff,x,4.1,z,root);
    for(const x of[-2,.4,2.0]){B(.04,.5,.04,0x2a2a30,x+.8,1.35,-.4,{ns:true});M(new THREE.ConeGeometry(.2,.2,12),0x2a8a5a,x+.8,1.65,-.4,0x0a2a18)}
    o.tick=(T)=>{paper.position.z=-3.4+((T*.4)%1)*.5;paper.visible=((T*.4)%3)<2};
  })();

  /* 🏛️ 세무서 창구 (14x10x4.2) */
  (function(){
    const {root,B,o}=homeScene('tax_office',14,10,4.2,0xc8ccd4,0xf0f2f6,0x6a7a9a,'tile',null,SP(1.6,-.9),{pos:[8.6,5.8,7.6],look:[0,1.2,-.8]},{hemi:.9,sun:.3},0xe8ecf2);
    const {M,cyl,sph,plant,clock,sign,poster,chair}=mk(root,B);
    B(14,1.2,.2,0x2a4a8a,0,.6,-4.4);B(14,.08,.22,0xdfe8f4,0,1.24,-4.4,{ns:true});
    sign(-4.2,3.7,-4.3,3.4,.7,'국세청 · 세무서 민원실','#1a3a6a','#ffffff');
    /* 호출 전광판 */
    B(4.8,1.4,.2,0x05070c,2.4,3.3,-4.3);
    const bd=board(4.6,1.3,460,130,(c,w,h,T)=>{const n=54+Math.floor(T/4);c.fillStyle='#0a0f1a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('대기번호',20,40);c.fillStyle='#fff';c.font="bold 56px 'Malgun Gothic',sans-serif";c.fillText(String(n).padStart(3,'0'),20,100);c.fillStyle='#7aff9a';c.font="bold 30px 'Malgun Gothic',sans-serif";c.fillText('→ '+(1+(n%4))+'번 창구',200,100);c.fillStyle=(Math.floor(T*2)%2)?'#ff4a4a':'#7a1a1a';c.beginPath();c.arc(420,36,12,0,PI*2);c.fill();c.fillStyle='#ddd';c.font="22px 'Malgun Gothic',sans-serif";c.fillText('현재 대기 '+(12+(n%6))+'명',200,40)});bd.m.position.set(2.4,3.3,-4.19);root.add(bd.m);bd.upd(0);
    /* 태극기, 게시물, 시계 */
    B(.05,2.2,.05,0x8a8a92,-6.9,1.4,-1.2);B(1.4,.9,.04,0xffffff,-6.85,2.2,-.5,{ns:true});M(sph(.2),0xd83a3a,-6.84,2.2,-.5);M(sph(.2),0x2a5aa8,-6.84,2.14,-.5);
    poster(-6.9,2.2,2.2,1.5,1.2,'종합소득세 신고',['5월 1일 ~ 5월 31일','홈택스 · 방문 신고'],'#eef4ff','#1a3a6a',PI/2);poster(-6.9,2.2,3.8,1.2,1.2,'세금 탈루 신고',['국세청 126'],'#fff8e8','#b02a2a',PI/2);
    clock(-2.4,3.4,-4.34);
    /* 창구 4개 + 유리 칸막이 + 직원 */
    for(let k=0;k<4;k++){const x=-.2+k*2.0-1.0;B(1.8,1.0,.8,0xf4f4f0,x,.5,-3.0);B(1.9,.06,.9,0xb8c0d0,x,1.03,-3.0,{ns:true});B(1.7,.8,.04,0x9fd8ff,x,1.5,-2.62,{ns:true}).material=new THREE.MeshLambertMaterial({color:0x9fd8ff,transparent:true,opacity:.25});
      canvasPlane(.5,.4,80,64,(c,w,h)=>{c.fillStyle='#1a3a6a';c.fillRect(0,0,w,h);c.fillStyle='#ffd23f';c.font="bold 40px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(String(k+1),w/2,h/2)},root,x,2.1,-3.5);
      B(.5,.3,.04,0x2a2a32,x+.4,1.2,-3.2,{ns:true});glow(.44,.24,.02,0x9acfff,x+.4,1.22,-3.17,root);B(.2,.03,.3,0xfafaf8,x-.4,1.08,-2.8,{ns:true});
      addNpc(o,x,-3.7,0,{job:'회계·세무사',pose:'idle',age:30+k*3,male:k%2===0,outfit:OUT([0xcfe0f0,0xf4f4f6,0xe8e8ec,0xcfe0f0][k],0x1a1a28,0x4a6aa8)})}
    B(.7,1.4,.7,0xd83a3a,-5.6,.7,-2.4);B(.5,.4,.04,0x05070c,-5.6,1.5,-2.04,{ns:true});glow(.44,.3,.02,0xff6a4a,-5.6,1.5,-2.01,root);M(cyl(.1,.04,10),0xffffff,-5.6,1.05,-2.0);
    /* 대기 의자 + 민원인 + 신고서 작성대 */
    for(let r=0;r<2;r++)for(let k=0;k<4;k++)chair(-5+k*.9,1.2+r*1.4,0x4a6a9a,0);
    addNpc(o,-5,1.2,PI,{pose:'sit',age:60,male:true,outfit:OUT(0xc8a888,0x3a3a44)});addNpc(o,-3.2,2.6,PI,{pose:'sit',age:35,male:false,outfit:OUT(0xe8c0d0,0x3a3a44)});addNpc(o,-.4,.2,PI,{pose:'idle',age:44,male:true,outfit:OUT(0xdfe8ee,0x2a2a38,0x4a4a58,0x2a3a6a)});addNpc(o,4.2,1.2,PI,{pose:'idle',age:52,male:false,outfit:OUT(0xe0d0f0,0x2a2a38)});
    B(2.0,.1,.9,0x8a6a40,5.2,1.0,2.8);for(const dx of[-.9,.9])B(.08,1.0,.8,0x6a4020,5.2+dx,.5,2.8,{ns:true});for(let k=0;k<3;k++)B(.3,.02,.22,0xfafaf8,4.6+k*.5,1.06,2.8,{ns:true});M(cyl(.025,.2,6),0x2a3a8a,4.5,1.1,3.0);
    plant(6.2,-3.8,1.2);plant(-6.4,-3.8,1.1);B(.5,1.0,.5,0xe8e8ec,6.4,.5,-1.2);M(cyl(.18,.38,14),0x9fd8ff,6.4,1.2,-1.2,0x3a6a8a,.7);
    for(const x of[-3.4,0,3.4])for(const z of[-2,1.4])glow(2.2,.07,.4,0xfafcff,x,4.1,z,root);
    o.tick=(T)=>{if(Math.floor(T*2)!==o._l){o._l=Math.floor(T*2);bd.upd(T)}};
  })();

  /* 🏦 은행 영업점 (14x10x4.4) */
  (function(){
    const {root,B,o}=homeScene('bank_branch',14,10,4.4,0xe0d4bc,0xf4eee0,0x2a6a4a,'tile',null,SP(.4,.6),{pos:[8.6,6.0,7.6],look:[0,1.2,-.8]},{hemi:.9,sun:.3},0xeee6d4);
    const {M,cyl,sph,plant,clock,sign,poster,chair}=mk(root,B);
    B(14,1.2,.2,0x2a6a4a,0,.6,-4.4);B(14,.08,.22,0xe8d8a8,0,1.24,-4.4,{ns:true});
    sign(3.2,3.7,-4.3,4.2,.8,'새빛은행 · SAEBIT BANK','#1f5a3a','#ffe8a8');
    /* 금고 문 */
    const vd=M(cyl(1.5,.4,28),0xa8aeb8,-3.8,2.0,-4.2);vd.rotation.x=PI/2;const vr=M(cyl(1.2,.12,28),0x7a828e,-3.8,2.0,-3.98);vr.rotation.x=PI/2;
    for(let k=0;k<8;k++){const a=k/8*PI*2;B(.16,.16,.16,0x4a4e56,-3.8+Math.cos(a)*1.3,2.0+Math.sin(a)*1.3,-3.96,{ns:true})}
    const wh=new THREE.Group();wh.position.set(-3.8,2.0,-3.86);root.add(wh);for(let k=0;k<3;k++){const sp=new THREE.Mesh(new THREE.BoxGeometry(.9,.08,.08),new THREE.MeshLambertMaterial({color:0xe8c060}));sp.rotation.z=k/3*PI;wh.add(sp)}M(sph(.12),0xe8c060,-3.8,2.0,-3.82);
    sign(-3.8,.95,-4.3,2.2,.4,'금 고','#2a2e36','#e8c060');
    /* 호출 전광판 */
    const bd=board(2.6,.9,260,90,(c,w,h,T)=>{const n=118+Math.floor(T/5);c.fillStyle='#0a1410';c.fillRect(0,0,w,h);c.fillStyle='#7aff9a';c.font="bold 30px 'Malgun Gothic',sans-serif";c.textAlign='left';c.fillText('호출 '+String(n).padStart(3,'0'),16,38);c.fillStyle='#ffd23f';c.fillText('→ '+(1+(n%5))+'번 창구',16,76)});bd.m.position.set(0,3.2,-4.28);root.add(bd.m);bd.upd(0);B(2.8,1.0,.1,0x05070c,0,3.2,-4.34);
    clock(1.8,3.4,-4.34);
    /* 창구 5개 */
    B(10.6,1.0,.9,0xf4f0e4,.5,.5,-3.0);B(10.8,.07,1.0,0x2a6a4a,.5,1.03,-3.0,{ns:true});
    for(let k=0;k<5;k++){const x=-3.4+k*2.0;B(.05,.9,.04,0x9fd8ff,x+1.0,1.5,-2.58,{ns:true}).material=new THREE.MeshLambertMaterial({color:0x9fd8ff,transparent:true,opacity:.25});
      canvasPlane(.4,.3,64,48,(c,w,h)=>{c.fillStyle='#1f5a3a';c.fillRect(0,0,w,h);c.fillStyle='#ffe8a8';c.font="bold 32px sans-serif";c.textAlign='center';c.textBaseline='middle';c.fillText(String(k+1),w/2,h/2)},root,x,2.2,-3.45);
      B(.44,.3,.04,0x2a2a32,x+.4,1.2,-3.2,{ns:true});glow(.4,.24,.02,0x9acfff,x+.4,1.22,-3.17,root);B(.3,.12,.22,0xf8f8f4,x-.4,1.1,-2.7,{ns:true});
      if(k!==2)addNpc(o,x,-3.75,0,{job:'금융인',pose:'idle',age:28+k*3,male:k%2===1,outfit:OUT([0xf4f4f6,0xe8f4ee,0xf4f4f6,0xe8f4ee,0xf4f4f6][k],0x1a2a22,0x1f5a3a,0xe8c060)})}
    /* ATM 코너 */
    for(let k=0;k<3;k++){B(.9,1.8,.8,0x2a6a4a,5.4,.9,-.2+k*1.5-1.5);B(.7,.5,.05,0x05070c,5.0,1.4,-.2+k*1.5-1.5,{ns:true});glow(.62,.42,.03,0x7ad8ff,4.96,1.4,-.2+k*1.5-1.5,root);B(.5,.1,.3,0xd8d8dc,4.9,.9,-.2+k*1.5-1.5,{ns:true})}
    sign(6.9,3.0,-1.5,1.8,.5,'ATM 24시간','#1f5a3a','#ffe8a8',-PI/2);
    addNpc(o,4.0,-.5,PI/2,{pose:'idle',age:33,male:true,outfit:OUT(0xc8d8e8,0x2a2a38)});
    /* VIP 상담실(유리) */
    B(3.4,.08,.08,0xe8c060,-5.0,2.6,.8);B(3.4,2.6,.06,0x9fd8ff,-5.0,1.3,.8,{ns:true}).material=new THREE.MeshLambertMaterial({color:0x9fd8ff,transparent:true,opacity:.2});B(.06,2.6,2.6,0x9fd8ff,-3.3,1.3,2.1,{ns:true}).material=new THREE.MeshLambertMaterial({color:0x9fd8ff,transparent:true,opacity:.2});
    sign(-5.0,2.9,.76,1.6,.4,'VIP 상담실','#2a2e36','#e8c060');
    B(2.0,.45,.9,0x6a4a3a,-5.6,.28,2.6);B(2.0,.8,.25,0x6a4a3a,-5.6,.65,3.0,{ns:true});B(1.0,.08,.6,0x3a2a20,-4.4,.5,1.8);for(const dx of[-.4,.4])B(.06,.5,.5,0x2a1a10,-4.4+dx,.25,1.8,{ns:true});
    M(cyl(.07,.12,10),0xf4ecdc,-4.3,.62,1.8);
    /* 대기 의자·안내 데스크·팸플릿 */
    for(let k=0;k<4;k++)chair(-1.4+k*.9,2.6,0x2a6a4a,0);addNpc(o,-1.4,2.6,PI,{pose:'sit',age:62,male:false,outfit:OUT(0xd8b0c0,0x3a3a44)});addNpc(o,.4,2.6,PI,{pose:'sit',age:40,male:true,outfit:OUT(0xdfe8ee,0x2a2a38,0x4a4a58)});
    B(1.4,1.0,.6,0x6a4a3a,4.4,.5,3.6);B(1.5,.06,.7,0xe8d8a8,4.4,1.03,3.6,{ns:true});addNpc(o,4.4,4.1,0,{job:'금융인',pose:'idle',age:26,male:false,outfit:OUT(0xf4f4f6,0x1a2a22,0x1f5a3a,0xe8c060)});
    B(.5,1.4,.3,0xe8d8a8,6.4,.7,2.4);for(let r=0;r<3;r++)for(let k=0;k<3;k++)B(.12,.3,.1,[0x2a6a4a,0xe8c060,0xcfe0f0][(r+k)%3],6.28,.5+r*.35,2.28+k*.14,{ns:true});
    for(const [x,z] of[[-1.6,.8],[2.4,.8]]){B(.06,.9,.06,0xe8c060,x,.45,z,{ns:true});M(sph(.07),0xe8c060,x,.92,z)}B(4.0,.03,.03,0xb02a2a,.4,.8,.8,{ns:true});
    plant(6.3,-3.9,1.3);plant(-6.4,-3.9,1.2);plant(6.3,4.2,1.1);
    for(const x of[-3.4,0,3.4])for(const z of[-2,1.4])glow(2.2,.07,.4,0xfffbe8,x,4.3,z,root);
    for(const x of[-2.4,2.4]){B(.03,1.0,.03,0x2a2a30,x,3.9,1.6,{ns:true});M(new THREE.ConeGeometry(.4,.3,16),0xe8c060,x,3.35,1.6,0x4a3a10)}
    o.tick=(T)=>{if(Math.floor(T*2)!==o._l){o._l=Math.floor(T*2);bd.upd(T)}wh.rotation.z=Math.sin(T*.5)*.15};
  })();
})();
