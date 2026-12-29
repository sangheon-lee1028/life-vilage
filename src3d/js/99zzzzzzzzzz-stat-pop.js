/* 💥 능력치 팝업: 값이 바뀌면 주인공 머리 위로 "📖 학업 +5" 가 튀어 올라 상태창으로 날아간다.
 *  render() 끝에서 부른다. 직전 값과 비교하므로 어떤 일로 바뀌었든 모두 잡는다. */
(()=>{
  let snap=null,queue=[],timer=0,waited=0;
  const read=()=>{const v={money:Math.round(S.money||0)};for(const[k]of STAT)v[k]=Math.round(S[k]||0);return v};
  const covered=()=>document.body.classList.contains('oping')||document.body.classList.contains('isheet')||['end','ask'].some(id=>{const e=document.getElementById(id);return e&&!e.hidden});
  function targetOf(k){   // 날아갈 곳: 보이는 능력치 칸(돈은 이름 아래 줄). 상태창을 닫아 두었으면 연표 단추
    const el=k==='money'?document.getElementById('meta'):document.querySelectorAll('#stats .st')[STAT.findIndex(s=>s[0]===k)];
    const r=el&&el.getBoundingClientRect();if(r&&r.width>0&&r.height>0&&getComputedStyle(el).visibility!=='hidden')return{el,x:r.left+r.width/2,y:r.top+r.height/2};
    const b=document.getElementById('bL'),q=b&&b.getBoundingClientRect();return q&&q.width?{el:b,x:q.left+q.width/2,y:q.top+q.height/2}:null}
  function pop(it,i,at){
    const d=document.createElement('div');d.className='statpop'+(it.d<0?' minus':'');d.textContent=`${it.label} ${it.d>0?'+':''}${it.d}${it.k==='money'?'만원':''}`;
    document.body.appendChild(d);
    const x=at.x+(i%2?1:-1)*Math.ceil(i/2)*56,y=at.y-i*24,to=targetOf(it.k),tf=(px,py,s)=>`translate(${px}px,${py}px) translate(-50%,-50%) scale(${s})`;
    const up=d.animate([{transform:tf(x,y+22,.4),opacity:0},{transform:tf(x,y-10,1.15),opacity:1,offset:.18},{transform:tf(x,y-6,1),opacity:1,offset:.34,easing:'ease-in'},
      {transform:to?tf(to.x,to.y,.55):tf(x,y-70,.8),opacity:to?.9:0}],{duration:850,delay:i*110,fill:'both'});
    up.onfinish=()=>{d.remove();if(to&&to.el.isConnected)to.el.animate([{filter:'brightness(1)',transform:'scale(1)'},{filter:'brightness(1.8)',transform:'scale(1.12)'},{filter:'brightness(1)',transform:'scale(1)'}],{duration:380})}}
  function flush(){
    timer=0;if(!queue.length)return;
    if(covered()){if(waited++<60)timer=setTimeout(flush,300);else{queue=[];waited=0}return}   // 창이 떠 있으면 닫힐 때까지(최대 18초) 기다린다
    let at=window.W3D&&W3D.heroScreen?W3D.heroScreen():null;
    if(!at&&waited++<72){timer=setTimeout(flush,250);return}   // 장면이 바뀌는 중이면 끝난 뒤에
    at=at||{x:innerWidth/2,y:innerHeight*.42};waited=0;
    queue.sort((a,b)=>Math.abs(b.d)-Math.abs(a.d)).splice(0,5).forEach((it,i)=>pop(it,i,at));queue=[]}
  window.statPop=function(){
    if(!S)return;const v=read();
    if(!snap||snap.S!==S||snap.who!==S.full){snap={S,who:S.full,v};queue=[];return}   // 새 인생·불러오기 때는 띄우지 않는다
    for(const k in v){const d=v[k]-snap.v[k];if(!d)continue;
      const label=k==='money'?'💰':STAT.find(s=>s[0]===k)[1],old=queue.find(q=>q.k===k);if(old)old.d+=d;else queue.push({k,d,label})}
    snap.v=v;queue=queue.filter(q=>q.d);
    if(queue.length&&!timer)timer=setTimeout(flush,350)};
})();
