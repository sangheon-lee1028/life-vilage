/* ===== 일상 주식: 얼마를 넣을지 · 어떤 종목에 넣을지 고르고, 매달 오르내리는 걸 지켜본다 =====
 * S.stk = {val:현재 평가금, cost:넣은 원금, kind:'blue'|'growth'|'theme'}   (단위: 만원) */
const STK_KIND={
  blue:{n:'🏢 안정 대형주',desc:'천천히 오르고 크게 흔들리지 않아요',mu:.006,sd:.03},
  growth:{n:'🚀 성장주·ETF',desc:'오를 땐 크게 오르지만 흔들려요',mu:.011,sd:.07},
  theme:{n:'🎲 테마주·코인성 종목',desc:'한 방을 노려요 · 반토막도 흔해요',mu:.004,sd:.17}};
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const stkPct=()=>S.stk&&S.stk.cost?Math.round((S.stk.val/S.stk.cost-1)*100):0;
CH.cl_stock_amt={title:'📈 주식 투자',text:()=>`증권 앱을 열었다. 현재 자금 ${S.money}만원. 얼마를 넣어 볼까?${S.stk?` (보유 평가금 ${S.stk.val}만원, ${stkPct()>=0?'+':''}${stkPct()}%)`:''}`,opts:s=>[50,100,300,500,1000].map(a=>({id:'a'+a,label:`💰 ${a}만원`,desc:a>=500?'큰 결심이에요':'조금씩 시작해요',lock:()=>s.money<a?`자금 ${a}만원 필요`:null})).concat([{id:'half',label:'🔥 가진 돈의 절반',desc:'위험해요 · 잃으면 크게 아파요',lock:()=>s.money<100?'자금 100만원 필요':null},{id:'cancel',label:'🚪 오늘은 구경만 한다',desc:'아무것도 사지 않아요'}])};
APPLY.cl_stock_amt={};
for(const a of[50,100,300,500,1000])APPLY.cl_stock_amt['a'+a]=()=>{S.stkAmt=a;return stkChooseKind(a)};
APPLY.cl_stock_amt.half=()=>{S.stkAmt=Math.floor(S.money/2);return stkChooseKind(S.stkAmt)};
APPLY.cl_stock_amt.cancel=()=>{playD('stockbuy');return '📱 차트만 한참 들여다보다 앱을 닫았다. 아직은 용기가 나지 않는다.'};
function stkChooseKind(a){
  if(S.stk){return stkBuy(S.stk.kind,a)}    // 이미 가진 종목에 추가 매수
  S.pending='cl_stock_kind';return `💳 ${a}만원을 투자하기로 했다. 어떤 종목에 넣을까?`;
}
CH.cl_stock_kind={title:'📈 어떤 종목에 넣을까?',text:()=>`${S.stkAmt}만원을 투자한다. 종목 성격에 따라 결과가 크게 달라진다.`,opts:Object.keys(STK_KIND).map(k=>({id:k,label:STK_KIND[k].n,desc:STK_KIND[k].desc}))};
APPLY.cl_stock_kind={};
for(const k of Object.keys(STK_KIND))APPLY.cl_stock_kind[k]=()=>stkBuy(k,S.stkAmt);
function stkBuy(kind,a){
  if(S.money<a)return '💸 자금이 모자라 주문이 취소됐다.';
  playD('stockbuy');S.money-=a;
  if(!S.stk){S.stk={val:a,cost:a,kind};S.hist.push(`${S.year} 주식 투자 시작`)}else{S.stk.val+=a;S.stk.cost+=a}
  applyFx({happy:2});
  return `📈 ${a}만원을 ${STK_KIND[kind].n}에 넣었다. 체결 알림이 뜨자 손끝이 살짝 떨렸다. (보유 ${S.stk.val}만원)`;
}
CH.cl_stock_sell={title:'💵 주식 매도',text:()=>`보유 평가금 ${S.stk?S.stk.val:0}만원 (원금 ${S.stk?S.stk.cost:0}만원, ${stkPct()>=0?'+':''}${stkPct()}%). 어떻게 할까?`,opts:[
 {id:'all',label:'💵 전량 매도',desc:'수익도 손실도 확정해요'},
 {id:'half',label:'✂️ 절반만 매도',desc:'절반은 계속 지켜봐요'},
 {id:'hold',label:'🤞 버티며 계속 보유',desc:'더 오를지 몰라요'}]};
APPLY.cl_stock_sell={
 all:()=>stkSell(1),half:()=>stkSell(.5),
 hold:()=>{playD('stockbuy');applyFx({mental:-1});return '🤞 "조금만 더…" 하며 앱을 닫았다. 그날 밤 알림을 몇 번이고 확인했다. (멘탈 -1)'}};
function stkSell(r){
  if(!S.stk)return '보유한 주식이 없다.';
  const sell=Math.round(S.stk.val*r),cost=Math.round(S.stk.cost*r),pf=sell-cost;
  S.money+=sell;S.stk.val-=sell;S.stk.cost-=cost;if(S.stk.val<=0){S.stk=null}
  playD(pf>=0?'stockup':'stockdown');
  if(pf>=0){applyFx({happy:Math.min(10,3+Math.round(pf/40)),mental:1});return `💵 ${sell}만원어치를 팔았다. 수익은 ${pf}만원! 통장에 찍힌 숫자를 몇 번이고 확인했다. (행복 ↑)`}
  applyFx({mental:-3,happy:-2});return `💵 ${sell}만원어치를 팔았다. 손실 ${-pf}만원. 손실을 확정하는 손가락이 무거웠다. (멘탈 -3, 행복 -2)`;
}
/* 매달 시세가 움직인다 (tick 시작 시 호출) */
function stockMonth(L){
  const k=S.stk;if(!k||S.over)return;
  const P=STK_KIND[k.kind];let r=P.mu+P.sd*gauss();
  const ev=Math.random();if(ev<.012)r-=.28;else if(ev<.03)r+=.2;      // 시장 전체 폭락 · 급등
  r=Math.max(-.55,Math.min(.8,r));
  const was=k.val;k.val=Math.max(0,Math.round(k.val*(1+r)));
  if(k.val<=0){L('📉 종목이 거래정지되어 투자금이 사라졌다… (멘탈 -8, 행복 -6)','big');S.stk=null;applyFx({mental:-8,happy:-6});playD('stockdown');return}
  if(r>=.12){L(`📈 보유 종목이 ${Math.round(r*100)}% 급등했다! 평가금 ${k.val}만원 (${stkPct()>=0?'+':''}${stkPct()}%) (행복 +3)`,'big');applyFx({happy:3});playD('stockup')}
  else if(r<=-.12){L(`📉 보유 종목이 ${Math.round(-r*100)}% 폭락했다… 평가금 ${k.val}만원 (${stkPct()>=0?'+':''}${stkPct()}%) (멘탈 -3)`,'big');applyFx({mental:-3});playD('stockdown')}
  else if(Math.random()<.2)L(`📊 주식 평가금 ${k.val}만원 (${stkPct()>=0?'+':''}${stkPct()}%)`,'ev');
  if(!S.pending&&Math.abs(stkPct())>=40&&Math.random()<.3){S.pending='cl_stock_sell';L(stkPct()>0?'🔔 수익률이 크게 올랐다. 팔아야 할까?':'🔔 손실이 깊어졌다. 어떻게 할까?','ev')}
}
