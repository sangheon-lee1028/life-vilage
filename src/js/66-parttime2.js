/* ===== 알바 5종 추가 (7종 → 12종): 영화관 매점 · 옷가게 · 놀이공원 스태프 · 도서관 보조 · 헬스장 데스크 ===== */
for(const [n,sc,po] of [['pj_cinema','cinema','idle'],['pj_clothes','mall','idle'],['pj_amuse','amuse','walk'],['pj_library','library','idle'],['pj_gym','sport_gym','idle']])W3_MAP[n]={scene:sc,pose:po};
{const _o=DETAIL.parttime.opts;DETAIL.parttime.opts=()=>[..._o(),
 {id:'cinema',label:'🎬 영화관 매점',desc:'팝콘 냄새 · 영화 공짜 관람',kw:/영화관\s*알바|매점|팝콘/,fx:{money:35,social:2,happy:3},sc:'pj_cinema',text:n=>`${ga(n)} 영화관 매점에서 팝콘을 튀기고 콜라를 따랐다. 쉬는 시간에 예고편을 몰래 보는 재미가 있었다.`},
 {id:'clothes',label:'👗 옷가게',desc:'센스 + · 인맥 +',kw:/옷가게|의류\s*매장|쇼핑몰\s*알바/,fx:{money:40,social:3,happy:1},sc:'pj_clothes',text:n=>`${ga(n)} 옷가게에서 마네킹 코디를 바꾸고 손님에게 어울리는 옷을 골라 줬다. 눈썰미가 늘었다.`},
 {id:'amuse',label:'🎡 놀이공원 스태프',desc:'체력 - · 행복 + · 인맥 +',kw:/놀이공원\s*알바|놀이공원|롯데월드|에버랜드/,fx:{money:55,health:-2,social:3,happy:3},sc:'pj_amuse',text:n=>`${ga(n)} 놀이공원 어트랙션 앞에서 줄을 안내하고 아이들에게 손을 흔들어 줬다. 하루 종일 서 있어 다리가 뻐근했다.`},
 {id:'library',label:'📚 도서관 보조',desc:'조용해서 공부도 · 학업 +',kw:/도서관\s*알바|도서관\s*보조|사서\s*보조/,fx:{money:25,grade:1,mental:2},sc:'pj_library',text:n=>`${ga(n)} 도서관에서 반납된 책을 서가에 꽂고 대출 업무를 도왔다. 조용한 공기 속에서 마음이 차분해졌다.`},
 {id:'gymdesk',label:'🏋️ 헬스장 데스크',desc:'운동도 공짜 · 체력 +',kw:/헬스장\s*알바|헬스\s*데스크|피트니스\s*알바/,fx:{money:45,health:2,social:2},sc:'pj_gym',text:n=>`${ga(n)} 헬스장 데스크에서 회원 등록을 도우며 틈틈이 기구를 닦았다. 쉬는 시간에는 가볍게 운동을 했다.`}]}
