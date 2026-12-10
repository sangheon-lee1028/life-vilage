/* ===== 결과 화면 전용: 살아온 장면 사진첩 =====
 * 사진은 엔딩(결과) 화면에서만 쓴다. 인생 동안 겪은 장면 중 assets/events 에 그림이 있는 것만 골라 보여 준다.
 * 그림이 없는 장면은 그냥 건너뛴다. 그림을 폴더에 더 넣으면 다음 결과부터 자동으로 늘어난다. */
const ALBUM_MAX=24;
/* 사진첩에서 먼저 보여 줄 중요한 순간 (큰 사건·마음의 병) */
const ALBUM_FIRST=['sfmedal','sfbattle','graduation','gradfamily','proposal','marry','honeymoon','chuseok','stockup','petadopt','newcar','funeral','gravesite','accident','memorial','depression','crisis','burnout','bullied','breakup','divorce','prison','court','police','runaway','hermit'];
async function buildEndAlbum(root){
  if(!S||S.dead||!root||!S.seen)return;
  const picks=[];
  const order=[...ALBUM_FIRST.filter(k=>S.seen[k]),...Object.keys(S.seen).filter(k=>!ALBUM_FIRST.includes(k))];
  for(const sc of order){
    if(picks.length>=ALBUM_MAX)break;
    const u=await firstAsset([{kind:'events',id:sc}]);
    if(u)picks.push({sc,u,y:S.seen[sc]});
  }
  if(!picks.length||!root.isConnected)return;
  const box=root.querySelector('.box'),h=root.querySelector('ul');if(!box||!h)return;
  const al=document.createElement('div');al.className='endalbum';
  al.innerHTML=`<b>📷 살아온 장면들</b><div class="eagrid">${picks.map(p=>`<figure><img src="${bustUrl(p.u)}" alt="" loading="lazy"><figcaption>${p.y}년</figcaption></figure>`).join('')}</div>`;
  box.insertBefore(al,h);
}
(function(){const _s=hookIn('showEndingImage');_s.wrap=function(root,ids){_s.apply(this,arguments);buildEndAlbum(root)}})();
