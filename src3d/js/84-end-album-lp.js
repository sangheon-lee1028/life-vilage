/* ===== 📷 결과 화면: 살아온 특별한 순간들 (인생 마을 전용) =====
 * 예전에는 겪은 장면(S.seen)을 전부 늘어놓았다. 이제는 '인생 사진'(S.lp)에 저장된 특별한 사건만, 별이 높은 순으로 보여 준다.
 * 사진이 있으면 사진을, 없으면 이모지 카드를 쓴다. 특별한 사건이 없으면 사진첩은 나오지 않는다. */
const END_LP_MAX=12;
buildEndAlbum=async function(root){
  if(!S||S.dead||!root)return;
  try{lpScan()}catch(e){}
  const list=(S.lp||[]).slice().sort((a,b)=>(b.rar-a.rar)||(a.y-b.y)).slice(0,END_LP_MAX).sort((a,b)=>a.y-b.y);
  if(!list.length)return;
  const urls=[];
  for(const p of list){let u=null;try{if(p.imgs&&p.imgs.length&&typeof firstAsset==='function')u=await firstAsset(p.imgs)}catch(e){}urls.push(u)}
  if(!root.isConnected)return;
  const box=root.querySelector('.box'),h=root.querySelector('ul');if(!box||!h)return;
  if(box.querySelector('.endlp'))return;
  const al=document.createElement('div');al.className='endalbum endlp';
  al.innerHTML=`<b>📷 살아온 특별한 순간들</b><div class="eagrid">${list.map((p,i)=>`<figure>${urls[i]?`<img src="${bustUrl(urls[i])}" alt="" loading="lazy">`:`<div class="eaico">${p.ico}</div>`}<figcaption>${p.y}년 · ${p.t}</figcaption></figure>`).join('')}</div>`;
  (root.querySelector('.endhisth')||h).before(al);
};
