/* ===== 이미지 연동 (Gemini 등으로 미리 그린 일러스트) =====
 * 기존 캔버스 도트 그림은 그대로 두고, 준비된 이미지가 있으면 그 위에 부드럽게 덮어 보여 준다.
 * 이미지가 없거나 로딩에 실패하면 아무 일도 없던 것처럼 기존 그림이 그대로 보인다(Fallback).
 * 폴더·확장자는 아래 ASSET_CONFIG 한 곳에서 바꾼다. 파일 목록은 주소 뒤에 ?assets=1 을 붙여 열면 볼 수 있다. */
const ASSET_CONFIG={
  base:'./assets',                                   /* 기본 폴더 (./assets/events/..., ./assets/jobs/..., ./assets/endings/...) */
  ext:'.webp',                                       /* .webp / .png / .jpg 한 번에 변경 (기본으로 먼저 찾는 확장자) */
  alt:['.png','.jpg','.jpeg','.webp'],               /* 기본 확장자 파일이 없으면 이 확장자도 차례로 찾는다 → png 로 넣어도 자동 인식 */
  folders:{events:'events',jobs:'jobs',endings:'endings'},
  fadeMs:700,                                        /* 페이드인 시간(ms) */
  warn:true                                          /* 없는 파일을 console.warn 으로 알려 줌 (파일마다 한 번) */
};
const assetUrl=(kind,id,ext)=>`${ASSET_CONFIG.base}/${ASSET_CONFIG.folders[kind]||kind}/${id}${ext||ASSET_CONFIG.ext}`;
const assetExts=()=>[ASSET_CONFIG.ext,...ASSET_CONFIG.alt.filter(e=>e!==ASSET_CONFIG.ext)];
const ASSET_STATE=new Map();          /* url -> 'ok' | 'fail' | Promise */
const ASSET_WARNED=new Set();
const ASSET_BUST=new Map();            /* 파일이 바뀐 주소는 ?v=시간 을 붙여 브라우저 캐시를 피한다 */
const bustUrl=u=>ASSET_BUST.has(u)?u+'?v='+ASSET_BUST.get(u):u;
/* ⚡ 있는 이미지 목록(빌드할 때 assets 폴더를 보고 만든다 · 게시본은 assets/published.txt).
 *    목록에 없는 그림은 아예 요청하지 않는다 — 없는 그림 하나에 확장자·성별·형편 조합으로 최대 16번씩 헛요청이 나가던 것을 없앤다. */
const ASSET_HAVE=(typeof __ASSET_HAVE!=='undefined'&&__ASSET_HAVE)?new Set(__ASSET_HAVE):null;
function probeAsset(url,quiet){
  if(ASSET_STATE.has(url)){const v=ASSET_STATE.get(url);return v instanceof Promise?v:Promise.resolve(v==='ok')}
  if(ASSET_HAVE&&!ASSET_HAVE.has(url.replace(ASSET_CONFIG.base+'/',''))){ASSET_STATE.set(url,'fail');return Promise.resolve(false)}
  const p=new Promise(res=>{
    const im=new Image();
    im.onload=()=>{ASSET_STATE.set(url,'ok');res(true)};
    im.onerror=()=>{ASSET_STATE.set(url,'fail');res(false)};
    im.src=bustUrl(url);
  });
  ASSET_STATE.set(url,p);return p;
}
/* 주인공 성별 접미사: 남자 _m / 여자 _f. 성별 그림(id_m, id_f)이 있으면 먼저 쓰고, 없으면 공용 그림(id)을 쓴다 */
const genderSuffix=()=>(typeof S!=='undefined'&&S&&S.male===false)?'_f':'_m';
/* 집안 형편(_rich 부유 / _mid 평범 / _poor 어려움)은 초반(중·고등학생 시기)의 아래 장면에만 따로 둔다 */
const WEALTH_EARLY=new Set(['room','familytalk','quarrel','ramyeon','phone','sad','birthday','runaway','study','sneakers']);   /* 집 안(또는 집 현관) 장면만 */
const WEALTH_TIERS=['rich','mid','poor'];
const wealthSuffix=()=>(typeof S!=='undefined'&&S&&['middle','high','dropM','dropH'].includes(S.stage)&&WEALTH_TIERS.includes(S.family))?'_'+S.family:'';
const genderKey=()=>genderSuffix()+wealthSuffix();
/* 찾는 순서: 성별+집안 → 성별 → 집안 → 공용 */
function assetIdCandidates(id){
  const g=genderSuffix(),w=WEALTH_EARLY.has(id)?wealthSuffix():'',out=[];
  if(w)out.push(id+g+w);
  out.push(id+g);
  if(w)out.push(id+w);
  out.push(id);return out;
}
/* list: [{kind,id}, ...] 앞에서부터 처음으로 존재하는 이미지의 주소를 돌려준다. 없으면 null */
async function firstAsset(list){
  for(const it of list){
    if(!it||!it.id)continue;
    for(const id of assetIdCandidates(it.id)){
      for(const e of assetExts()){const u=assetUrl(it.kind,id,e);if(await probeAsset(u))return u}
    }
    const main=assetUrl(it.kind,it.id);          /* 어느 것도 없을 때만, 공용 경로를 한 번 알려 준다 */
    if(ASSET_CONFIG.warn&&!ASSET_WARNED.has(main)){ASSET_WARNED.add(main);console.warn('[이미지 없음] '+main+' (또는 '+it.id+genderSuffix()+')')}
  }
  return null;
}
/* ---- 장면 이미지: 캔버스 위에 겹쳐 보이는 두 겹 레이어로 크로스페이드 ---- */
const SceneImg={
  layers:[],cur:0,key:'',token:0,
  init(){
    this.layers=[document.getElementById('sceneImgA'),document.getElementById('sceneImgB')].filter(Boolean);
    this.layers.forEach(el=>{el.style.transition=`opacity ${ASSET_CONFIG.fadeMs}ms ease`});
  },
  show(list){
    if(!this.layers.length)return;
    const key=genderKey()+'|'+list.map(x=>x&&x.kind+':'+x.id).join('|');
    if(key===this.key)return;this.key=key;const tk=++this.token;
    firstAsset(list).then(url=>{if(tk!==this.token)return;url?this.apply(url):this.hide()});
  },
  apply(url){
    const old=this.layers[this.cur];
    if(old&&old.dataset.src===url&&old.classList.contains('on'))return;
    const nxt=this.layers[1-this.cur]||old;
    nxt.src=bustUrl(url);nxt.dataset.src=url;
    setTimeout(()=>{nxt.classList.add('on');if(old&&old!==nxt)old.classList.remove('on')},30);   /* 이미지가 놓인 다음 프레임에 켜서 페이드인 */
    this.cur=this.layers.indexOf(nxt);
  },
  hide(){this.layers.forEach(el=>el.classList.remove('on'))}
};
/* ---- 엔딩 이미지: 엔딩 창 위쪽에 페이드인. 없으면 아무것도 넣지 않는다(기존 이모지가 그대로 보임) ---- */
function showEndingImage(root,ids){
  const wrap=root&&root.querySelector('.endimgwrap');if(!wrap)return;
  firstAsset(ids.map(id=>typeof id==='object'?id:({kind:'endings',id}))).then(url=>{   /* 문자열은 엔딩 사진, {kind,id} 는 그 종류의 사진(직업 사진을 엔딩에도 쓸 때) */
    if(!url||!wrap.isConnected)return;
    const im=document.createElement('img');im.className='endimg';im.alt='';im.src=bustUrl(url);
    im.style.transition=`opacity ${ASSET_CONFIG.fadeMs}ms ease`;wrap.appendChild(im);
    setTimeout(()=>im.classList.add('on'),30);
  });
}
