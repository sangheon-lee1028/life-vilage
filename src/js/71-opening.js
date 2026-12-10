/* ===== 🎬 오프닝: 타이틀 → 오프닝 대사 → "이 아이를 키우시겠습니까?" ===== (마을 버전에서만 쓰인다)
 * 타이틀 화면: 실제 3D 마을이 천천히 돌아가는 파노라마 위에 로고와 메뉴(이어하기 · 새 인생 · 도감 · 게임 방법 · 만든 이야기)가 놓인다.
 *   (인기 있는 게임들의 타이틀 구성을 참고: 움직이는 배경 · 왼쪽 세로 메뉴 · 반딧불이/꽃잎 파티클 · 팁 문구 · 버전 표기)
 * 새 인생: 오프닝 대사(한 글자씩 나타남) → 아이 한 명이 나타나고(뒤에 3D로 보인다) "키운다 / 다른 아이 보기"를 고른다. */
const OP_LINES=[
 '어느 봄날, 한 아이가 교문 앞에 서 있습니다.',
 '열세 살. 아직 아무것도 정해지지 않은 나이.',
 '당신은 이 아이의 삶을 곁에서 지켜보는 존재입니다.',
 '아이는 스스로 걷고, 갈림길에서는 당신의 선택을 기다립니다.',
 '타고난 재능은 방향을 알려 줄 뿐, 길은 선택이 만듭니다.',
 '열세 살부터 서른 살까지.\n이 아이의 인생이 시작됩니다.'];
const OP_TIPS=[
 '💡 재능은 방향을 알려 줄 뿐이에요. 학창 시절의 선택이 직업을 정해요.',
 '💡 운동을 좋아하면 몸이 좋아지고, 귀찮아하면 몸이 불어요. 스무 살에 선택이 찾아와요.',
 '💡 집안 형편에 따라 알바와 학원, 놀 시간이 달라져요.',
 '💡 동아리는 아무 곳이나 들 수 있어요. 재능과 맞으면 더 많이 배워요.',
 '💡 직업마다 루트가 있어요. 의사·간호사·미용사·교사·크리에이터·장교·NASA까지.',
 '💡 ⏸ 멈춤 단추로 쉬어 갈 수 있고, ⚡ 빠르게로 시간을 줄일 수 있어요.',
 '💡 도감에는 걸어간 길마다 채워져요. 모든 칸을 모아 보세요.',
 '💡 화면은 마우스로 끌어 돌릴 수 있고, 휠로 가까이 볼 수 있어요.'];
function openingScreen(had){
  return new Promise(resolve=>{
    const root=document.createElement('div');root.id='opening';document.body.appendChild(root);document.body.classList.add('oping');
    let timer=null,tipT=null;
    /* 타이틀 뒤의 3D 배경: 마을이 천천히 돈다 */
    const panorama=on=>{window.__titleOrbit=!!on;try{if(on){V.act='street';V.start=performance.now();V.until=performance.now()+1e11}else{V.until=0;if(window.__resetView)window.__resetView()}}catch(e){}};
    const done=()=>{clearInterval(tipT);panorama(false);document.body.classList.remove('oping');root.classList.add('out');document.dispatchEvent(new Event('opening-done'));setTimeout(()=>root.remove(),800);resolve()};
    const over=!!(had&&S&&S.over);
    if(!had)newLife();
    const petals=Array.from({length:28},(_,i)=>`<i class="${i%3?'pt':'ff'}" style="left:${Math.random()*100}%;animation-delay:${(Math.random()*9).toFixed(1)}s;animation-duration:${(7+Math.random()*7).toFixed(1)}s"></i>`).join('');
    const logo=[...'인생'].map((c,i)=>`<span style="animation-delay:${i*.12}s">${c}</span>`).join('')+'<em></em>'+[...'마을'].map((c,i)=>`<b style="animation-delay:${.36+i*.12}s">${c}</b>`).join('');
    function modal(title,html){
      const m=document.createElement('div');m.className='opmodal';m.innerHTML=`<div class="opmbox"><h3>${title}</h3><div class="opmbody">${html}</div><button class="opb main opmok">확인</button></div>`;
      root.appendChild(m);m.querySelector('.opmok').onclick=()=>m.remove();m.onclick=e=>{if(e.target===m)m.remove()}}
    /* 1) 타이틀 */
    function title(){
      clearTimeout(timer);clearInterval(tipT);root.onclick=null;root.className='title';
      panorama(true);
      root.innerHTML=`<div class="opvig"></div><div class="oppart">${petals}</div>
        <div class="optw"><div class="oplogo">${logo}</div>
        <nav class="opmenu">
          ${had&&!over?'<button class="opm main" id="opCont"><i>▶</i>이어서 하기</button>':''}
          ${over?'<button class="opm main" id="opResult"><i>📜</i>지난 인생 결과 보기</button>':''}
          <button class="opm ${had?'':'main'}" id="opNew"><i>🌱</i>새 인생 시작</button>
          <button class="opm" id="opDex"><i>📖</i>도감</button>
          <button class="opm" id="opHow"><i>❔</i>게임 방법</button>
          <button class="opm" id="opAbout"><i>🏅</i>만든 이야기</button>
        </nav></div>
`;
      const q=id=>root.querySelector('#'+id);
      /* 저장한 인생에 필요한 코드가 아직 오는 중이면 기다렸다가 넘어간다 */
      const ready=async b=>{if(!window.__resume)return;b.innerHTML='<i>⏳</i>불러오는 중…';await window.__resume;window.__resume=null};
      for(const id of ['opCont','opResult'])if(q(id))q(id).onclick=async function(){await ready(this);done()};
      q('opNew').onclick=async()=>{await ready(q('opNew'));if(had&&!over&&!(await ask('저장된 인생이 있어요. 새 인생을 시작하면 지금 인생은 사라져요. 그래도 시작할까요?')))return;if(had)newLife();clearInterval(tipT);
        /* 오프닝 대사는 처음 한 번만 보여 주고, 다음부터는 바로 아이 소개로 */
        let seen=false;try{seen=!!localStorage.getItem('op_seen');localStorage.setItem('op_seen','1')}catch(e){}
        if(seen)decide();else intro(0)};
      q('opDex').onclick=()=>{try{dexOpen()}catch(e){}};
      q('opHow').onclick=()=>modal('❔ 게임 방법','<p>🧒 열세 살 아이의 인생을 서른 살까지 지켜보는 게임이에요.</p><p>🌟 시작할 때 <b>재능</b>과 집안, 외모가 정해져요. 재능을 누르면 직업 후보를 볼 수 있어요.</p><p>▶ 시간은 저절로 흘러요. 갈림길이 나오면 멈추고, <b>선택</b>에 따라 인생이 달라져요.</p><p>⏸ 멈추거나 ⚡ 빠르게 볼 수 있어요.</p><p>📖 걸어간 길은 <b>도감</b>에 쌓이고, 새 인생을 뽑아도 사라지지 않아요.</p>');
      q('opAbout').onclick=()=>modal('🏅 만든 이야기','<p>인생 마을은 “한 사람의 인생을 신의 시점에서 지켜본다면?”이라는 질문에서 시작된 3D 복셀 인생 시뮬레이션이에요.</p><p>직업 57가지, 동아리 12곳, 여행지 8곳, 도감 수백 칸. 어두운 길에도 책임과 대가, 돌아오는 길이 함께 있어요.</p><p>모든 장면은 브라우저 안에서 그려지고, 저장은 이 기기에만 남아요.</p>');
    }
    /* 2) 오프닝 대사 */
    function intro(i){
      clearTimeout(timer);
      if(i>=OP_LINES.length){decide();return}
      root.className='intro';
      root.innerHTML=`<div class="oppart">${petals}</div><div class="opline" id="opline"></div><button class="opskip" id="opSkip">건너뛰기 ▸</button><div class="ophint">화면을 눌러 다음으로</div><div class="opdots">${OP_LINES.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div>`;
      const el=root.querySelector('#opline'),txt=OP_LINES[i];el.textContent='';
      let k=0;const typer=setInterval(()=>{k++;el.textContent=txt.slice(0,k);if(k>=txt.length){clearInterval(typer);timer=setTimeout(()=>intro(i+1),1450)}},42);   // 6줄 합쳐 약 16초
      root.onclick=e=>{
        if(e.target.id==='opSkip'){clearInterval(typer);clearTimeout(timer);decide();return}
        clearInterval(typer);clearTimeout(timer);
        if(el.textContent.length<txt.length){el.textContent=txt;timer=setTimeout(()=>intro(i+1),1400)}else intro(i+1)};
    }
    /* 3) 이 아이를 키우시겠습니까? */
    function decide(){
      clearTimeout(timer);root.onclick=null;root.className='decide';panorama(false);
      if(typeof introSheet==='function'){root.style.visibility='hidden';introSheet().then(()=>{root.style.visibility='';try{addLog('🌱 한 아이의 인생이 시작되었다. 이제부터 곁에서 지켜본다.','ev');render()}catch(e){}done()});return}   /* 마을 버전: 3D 자기소개 창 */
      const f=(typeof fam==='function')?fam():{icon:'🏠',n:''};
      const tr=(S.traits||[]).map(t=>(typeof TRAITS!=='undefined'&&TRAITS[t])?TRAITS[t].n:t).join(', ');
      root.innerHTML=`<div class="opdq"><div class="opq">이 아이를 키우시겠습니까?</div>
        <div class="opcard"><div class="opname">${S.full} <small>${S.male?'남자아이':'여자아이'} · 13세</small></div>
        <div class="oprow"><span>🏘️ ${S.region||''}</span><span>${f.icon} ${f.n||'집안'}</span><span>🧠 ${tr}</span></div>
        <div class="oprow"><span>🪞 ${typeof lookText==='function'?lookText(S.look):''}</span></div>
        <p class="opsay">${S.speech||''}</p></div>
        <div class="opbtns"><button class="opb main" id="opGo">🌱 키운다</button><button class="opb" id="opRe">🔄 다른 아이 보기</button><button class="opb" id="opBack">← 처음으로</button></div></div>`;
      const q=id=>root.querySelector('#'+id);
      q('opGo').onclick=()=>{try{addLog('🌱 한 아이의 인생이 시작되었다. 이제부터 곁에서 지켜본다.','ev');render()}catch(e){}done()};
      q('opRe').onclick=()=>{newLife();decide()};
      q('opBack').onclick=()=>title();
    }
    title();
  });
}
