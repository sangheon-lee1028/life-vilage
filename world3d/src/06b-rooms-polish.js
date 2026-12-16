/* ===== 교실 · 집 꾸미기: 창밖 풍경 · 벽 아래 판넬 · 햇빛 · 소품 ===== */
(function(){
  const PI=Math.PI;
  /* 벽 아래 판넬: 판 + 윗 테두리 + 세로 홈 */
  function panel(B,len,h,c,edge,x,z,side){   // side: 'back' 뒷벽 | 'left' 왼쪽 벽
    const b=side==='back',p=(w,hh,d,col,u,y,out)=>B(b?w:d,hh,b?d:w,col,b?x+u:x+out,y,b?z+out:z+u,{ns:true});
    p(len,h,.06,c,0,h/2+.02,.03).userData.panel=1;p(len,.1,.12,edge,0,h+.05,.06);
    const n=Math.max(1,Math.round(len/1.3));for(let i=1;i<n;i++)p(.05,h-.28,.03,edge,-len/2+i*len/n,h/2+.08,.07);
  }
  const leaf=[0x3f8f4a,0x55a84e,0x2f7a46];
  function plant(root,x,y,z,s){
    meshIn(root,cylOf(.3*s,.22*s,.5*s,12),0xc0704a,x,y+.25*s,z);meshIn(root,cylOf(.33*s,.33*s,.08*s,12),0xa85c3c,x,y+.52*s,z);
    for(const [dx,dy,dz,r,k] of[[0,.85,0,.3,0],[-.22,.75,.08,.21,1],[.2,.8,-.06,.23,2],[.05,1.12,.02,.2,1],[-.1,1,-.14,.18,2],[.14,.68,.18,.16,0]])meshIn(root,sphOf(.3),leaf[k],x+dx*s,y+dy*s,z+dz*s).scale.setScalar(r*s/.3);
  }
  /* 커튼 주름과 봉 */
  function folds(B,x,y,z,w,h,c,side){
    for(let i=0;i<3;i++){const u=-w/2+w*(i+.5)/3;B(side?.07:w*.14,h,side?w*.14:.07,c,side?x:x+u,y,side?z+u:z,{ns:true})}
  }

  {   // 06-stage 뒤에서 바로 실행: 교실과 본가가 이미 만들어져 있다
    /* ── 교실 ── */
    const sc=WORLD.school;
    if(sc){const root=sc.root,B=Bx(root),W=17,D=13;
      panel(B,W,1.22,0xc99a63,0x9a6f42,0,-D/2,'back');panel(B,D,1.22,0xc99a63,0x9a6f42,-W/2,0,'left');
      for(const z of[-5.2,-1.6,2]){folds(B,-W/2+.32,3.1,z,.7,3.2,0x74a0c2,true);}
      B(.06,.08,10.4,0x8a6a44,-W/2+.36,4.78,-1.6,{ns:true});
      plant(root,7.6,0,-5.8,1.5);plant(root,-3.45,1.3,-5.15,.45);
      B(.34,.5,.34,0xf4f0e8,-5.9,1.55,-4.55,{ns:true});for(let i=0;i<5;i++)meshIn(root,sphOf(.1),[0xff7a9a,0xffd23f,0xff9a5a,0xffffff,0xd88af0][i],-5.9+(i-2)*.09,1.95+(i%2)*.1,-4.55);
    }
    /* ── 본가: 보통 ── */
    const mid=WORLD.home.mid;
    if(mid){const root=mid.root,B=Bx(root),W=13,D=11,z0=-D/2;
      panel(B,W,1.05,0xaebf98,0xf4ead2,0,z0,'back');
      panel(B,7.6,1.05,0xaebf98,0xf4ead2,-W/2,-1.7,'left');panel(B,1.6,1.05,0xaebf98,0xf4ead2,-W/2,4.7,'left');
      folds(B,-.9,3.1,z0+.3,.7,3,0xc98a3c);folds(B,2.5,3.1,z0+.3,.7,3,0xc98a3c);B(4.4,.09,.09,0x8a5a2b,.8,4.68,z0+.34,{ns:true});
      const rug=canvasPlane(4.4,3.1,440,310,(c,w,h)=>{c.fillStyle='#b45a46';c.fillRect(0,0,w,h);c.strokeStyle='#f1dcb0';c.lineWidth=10;c.strokeRect(18,18,w-36,h-36);c.lineWidth=3;c.strokeRect(36,36,w-72,h-72);
        c.fillStyle='#e8c890';for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=80+i*70,y=85+j*70;c.beginPath();c.moveTo(x,y-18);c.lineTo(x+18,y);c.lineTo(x,y+18);c.lineTo(x-18,y);c.fill()}
        for(let i=0;i<5000;i++){c.fillStyle=Math.random()<.5?'rgba(0,0,0,.09)':'rgba(255,255,255,.09)';c.fillRect(Math.random()*w,Math.random()*h,2,2)}},root,.5,.046,1.2);
      rug.rotation.x=-PI/2;
      /* 침대 옆 협탁과 등 */
      B(.85,.8,.8,0x9a6a38,1.6,.4,-4.9);B(.95,.08,.9,0xb07c44,1.6,.84,-4.9);B(.3,.07,.04,0xe8c870,1.6,.55,-4.48,{ns:true});
      meshIn(root,cylOf(.05,.14,.34,10),0x5a6a7a,1.6,1.05,-4.9);glow(.46,.34,.46,0xffe6b0,1.6,1.38,-4.9,root);
      /* 책상 위 선반 */
      B(2.2,.1,.42,0x9a6a38,-3.4,2.35,z0+.24);for(let i=0;i<7;i++)B(.14,.44+(i%3)*.07,.3,[0xcc5a4a,0x4a7acc,0x4aa87a,0xd8b04a,0x8a6acc][i%5],-4.3+i*.17,2.62+(i%3)*.035,z0+.24,{ns:true});
      plant(root,-2.6,2.4,z0+.24,.38);
      /* 구석 스탠드 · 화분 */
      B(.6,.07,.6,0x3a3a44,-5.9,.04,-4.8,{ns:true});B(.08,2.5,.08,0x3a3a44,-5.9,1.3,-4.8,{ns:true});meshIn(root,cylOf(.24,.44,.5,14),0xf0d8a8,-5.9,2.7,-4.8);
      const l=new THREE.PointLight(0xffc878,.45,9);l.position.set(-5.5,2.6,-4.3);root.add(l);
      plant(root,-5.8,0,4.6,1.4);plant(root,5.9,0,-.1,1.15);
      /* 침대 위 쿠션 · 접은 담요 */
      B(.6,.22,.5,0xf0b450,2.75,1.05,-4.2,{ns:true});B(2.66,.12,.9,0xe8e0d0,3.7,.98,-1.2,{ns:true});
    }
    /* ── 본가: 넉넉 ── */
    const rich=WORLD.home.rich;
    if(rich){const root=rich.root,B=Bx(root),W=16,D=13,z0=-D/2;
      panel(B,W,1.35,0x8f6038,0xd9b86a,0,z0,'back');
      panel(B,8.9,1.35,0x8f6038,0xd9b86a,-W/2,-2.05,'left');panel(B,2,1.35,0x8f6038,0xd9b86a,-W/2,5.5,'left');
B(.1,3,.04,0xcaa75a,0,3.4,z0+.23,{ns:true});B(3.2,.08,.04,0xcaa75a,0,3.4,z0+.23,{ns:true});
      folds(B,-2.3,3.4,z0+.4,.9,3.8,0x842c3c);folds(B,2.3,3.4,z0+.4,.9,3.8,0x842c3c);B(6.2,.11,.11,0xcaa75a,0,5.4,z0+.45,{ns:true});
      plant(root,-7,0,-5.6,1.7);plant(root,7,0,5.2,1.6);
    }
    /* ── 본가: 어려움 (낡은 살림) ── */
    const poor=WORLD.home.poor;
    if(poor){const root=poor.root,B=Bx(root),D=8,z0=-D/2,W=9;
      canvasPlane(1.7,1.5,187,165,winView('alley'),root,1.8,3.2,z0+.112);
      /* 창턱의 작은 화분 · 벽 달력 · 신발 · 주전자 */
      B(2.1,.1,.34,0x6a5846,1.8,2.2,z0+.2);plant(root,1.2,2.25,z0+.22,.36);
      canvasPlane(.9,1.1,90,110,(c,w,h)=>{c.fillStyle='#f4efdf';c.fillRect(0,0,w,h);c.fillStyle='#4a7a9a';c.fillRect(0,0,w,28);c.fillStyle='#555';c.font="10px sans-serif";for(let i=0;i<30;i++)c.fillText(String(i+1),8+(i%7)*11,44+Math.floor(i/7)*14)},root,-.9,2.3,z0+.1);
      for(const x of[-W/2+.55,-W/2+.95])B(.3,.14,.55,0x4a4a52,x,.07,3.4,{ns:true});
      meshIn(root,cylOf(.22,.26,.32,12),0x9aa4ac,-1.3,1.2,-3.0);meshIn(root,sphOf(.1),0x3a3a42,-1.3,1.4,-3.0);
    }
  }
})();

/* ===== 자주 가는 가게: 빈 벽 채우기 ===== */
(function(){
  const poster=(root,w,h,x,y,z,ry,bg,fg,title,lines)=>canvasPlane(w,h,Math.round(w*110),Math.round(h*110),(c,W,H)=>{
    c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(6,6,W-12,H-12);c.fillStyle=fg;c.textAlign='center';
    c.font="bold "+Math.round(H*.2)+"px Jua,'Malgun Gothic',sans-serif";c.fillText(title,W/2,H*.3);
    c.font=Math.round(H*.13)+"px Jua,'Malgun Gothic',sans-serif";(lines||[]).forEach((t,i)=>c.fillText(t,W/2,H*(.52+i*.18)))},root,x,y,z,ry);
  const pot=(root,x,y,z,s)=>{meshIn(root,cylOf(.3,.22,.5,12),0xc0704a,x,y+.25*s,z).scale.setScalar(s);
    for(const [dx,dy,dz,k,c] of[[0,.78,0,1,0x3f8f4a],[-.2,.66,.08,.72,0x55a84e],[.2,.72,-.05,.78,0x2f7a46],[.02,1.02,.02,.66,0x55a84e]])meshIn(root,sphOf(.3),c,x+dx*s,y+dy*s,z+dz*s).scale.setScalar(k*s)};
  const later=(key,fn)=>{if(key in SCENES_RAW)augApply(key,fn);else (W3AUGQ.q[key]=W3AUGQ.q[key]||[]).push(fn)};   // 아직 안 만든 장면은 만들어질 때 붙인다
  later('shop_cafe',(root,B,o,tick)=>{   // 뒷벽: 컵 · 원두 선반, 칠판 메뉴, 액자 / 카운터 앞 나무 살
    const z0=-5.5;
    for(const y of[2.45,3.25]){B(3.2,.09,.4,0x8a5a2b,-4.6,y,z0+.22);
      for(let i=0;i<8;i++){const x=-5.95+i*.39;
        if(y<3)meshIn(root,cylOf(.12,.09,.22,12),[0xffffff,0xf4ecdc,0xc8705a,0x7a9a8a][i%4],x,y+.16,z0+.22);
        else if(i%3===2)pot(root,x,y+.04,z0+.22,.34);
        else{meshIn(root,cylOf(.14,.14,.36,12),[0x8a5a3a,0xb08a5a,0x6a4a32][i%3],x,y+.23,z0+.22);meshIn(root,cylOf(.15,.15,.06,12),0xe8dcc4,x,y+.44,z0+.22)}}}
    B(2.7,1.7,.08,0x8a5a2b,-1.1,3.05,z0+.06,{ns:true});
    poster(root,2.5,1.5,-1.1,3.05,z0+.115,0,'#2f3a36','#f4f0e0','오늘의 원두',['에티오피아 · 콜롬비아','직접 내려 드려요']);
    for(const [x,c] of[[-6.55,0xd88a5a],[.65,0x7a9ac0]]){B(.62,.82,.06,0x8a5a2b,x,3.3,z0+.05,{ns:true});B(.48,.68,.04,c,x,3.3,z0+.09,{ns:true});meshIn(root,sphOf(.14),0xfff0c8,x,3.38,z0+.11).scale.z=.2}
    for(let i=0;i<15;i++)B(.07,1.04,.05,0x8a6438,-5.55+i*.42,.6,-1.47,{ns:true});
    pot(root,2.0,0,-5.0,1.3);
  });
  later('restaurant',(root,B,o,tick)=>{   // 벽 아래 나무 판넬 · 액자 · 벽등 · 깔개 · 촛불 · 화분
    const z0=-4.5,x0=-6;o.env={hemi:.64,sun:.26};
    for(const [w,d,x,z] of[[12,.07,0,z0+.035],[.07,9,x0+.035,0]]){B(w,1.15,d,0x4a2a1e,x,.58,z,{ns:true});B(w>1?w:.14,.09,d>1?d:.14,0xc8a060,x>x0+1?x:x0+.07,1.2,z<z0+1?z0+.07:z,{ns:true})}
    for(const [x,bg,c] of[[-4.6,'#c8a868','#7a2a3a'],[-2.9,'#8aa8a0','#2a4a3a']]){B(1.3,1.6,.08,0xc8a060,x,2.9,z0+.06,{ns:true});
      canvasPlane(1.12,1.42,112,142,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=c;g.beginPath();g.ellipse(W/2,H*.66,W*.24,H*.2,0,0,7);g.fill();g.fillRect(W*.44,H*.26,W*.12,H*.3);g.fillStyle='rgba(255,240,200,.7)';g.beginPath();g.arc(W*.28,H*.24,11,0,7);g.fill()},root,x,2.9,z0+.11)}
    for(const x of[-5.6,-1.6,.0]){B(.2,.26,.12,0xc8a060,x,2.55,z0+.08,{ns:true});glow(.26,.34,.18,0xffd890,x,2.85,z0+.16,root)}
    for(const [x,z] of[[-2.6,1.2],[3,2.6]]){B(3.4,.02,3.8,0x8a2a34,x,.012,z,{ns:true});B(3,.02,3.4,0xa84a42,x,.022,z,{ns:true});
      meshIn(root,cylOf(.05,.05,.3,8),0xfff4e0,x-.45,1.21,z-.1);glow(.07,.13,.07,0xffc860,x-.45,1.43,z-.1,root);
      meshIn(root,cylOf(.07,.05,.24,10),0xbfe0ff,x+.05,1.18,z+.45);meshIn(root,cylOf(.3,.3,.03,16),0xffffff,x-.1,1.08,z+.55);meshIn(root,cylOf(.3,.3,.03,16),0xffffff,x-.1,1.08,z-.55)}
    const l=new THREE.PointLight(0xffb870,.55,12);l.position.set(-2.5,3,-2.5);root.add(l);
    pot(root,-5.3,0,3.8,1.3);
  });
  later('barracks',(root,B,o,tick)=>{   // 침대 사이 창문 · 화분
    for(const x of[-2.1,2.1]){B(1.7,1.5,.14,0xeef0e4,x,3.35,-5.43,{ns:true});B(1.5,1.3,.06,0x9fd3f2,x,3.35,-5.36,{ns:true});B(.08,1.3,.06,0xeef0e4,x,3.35,-5.31,{ns:true});B(1.9,.1,.3,0xd8d4c0,x,2.58,-5.36,{ns:true})}
    pot(root,6.2,0,4.6,1.3);
  });
  later('shop_conv',(root,B,o,tick)=>{   // 뒷벽: 음료 냉장고, 왼쪽 벽: 행사 안내
    const z0=-7;
    for(let i=0;i<5;i++){const x=-1.6+i*2.05;
      B(1.96,3,.5,0xdfe6ee,x,1.5,z0+.26);B(1.72,2.5,.06,0x2a3a4a,x,1.5,z0+.52,{ns:true});
      glow(1.66,.08,.06,0xeaf8ff,x,2.68,z0+.57,root);
      for(let r=0;r<4;r++){B(1.7,.05,.22,0xcfd8e0,x,.42+r*.6,z0+.62,{ns:true});
        for(let c=0;c<6;c++){const col=[0xe85a4a,0x4a8ae8,0xf0c040,0x5ab86a,0xf08ab0,0xf4f4f0][(i*2+r+Math.floor(c/2))%6];
          meshIn(root,cylOf(.09,.09,.34,10),col,x-.68+c*.272,.62+r*.6,z0+.64,false);meshIn(root,cylOf(.04,.06,.1,8),0xf4f4f0,x-.68+c*.272,.83+r*.6,z0+.64,false)}}
      B(.07,2.5,.06,0xcfd8e0,x+.7,1.5,z0+.76,{ns:true});
    }
    sign('시원한 음료',4.2,.7,'#2f9a5a','#ffffff',root,2.5,3.55,z0+.2,0);
    poster(root,1.8,1.3,-11.82,2.7,-1,Math.PI/2,'#fff4c4','#cc2f3f','2+1 행사',['음료 · 과자','이번 달까지']);
    poster(root,1.5,1.3,-11.82,2.7,1.6,Math.PI/2,'#eaf6ff','#1a5a8a','택배 접수',['오후 5시 마감']);
    pot(root,-11,0,6,1.5);
  });
})();
