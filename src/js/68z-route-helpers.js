/* ===== 직업 루트 공용 도우미 =====
 * 여러 직업 파일이 함께 쓰는 도우미는 여기 둔다. 재능별로 따로 불러오는 묶음(tools/route_modules.json) 안에 두면,
 * 그 묶음을 아직 안 불러온 다른 파일이 쓸 때 멈추기 때문이다. (함수 선언이라 본 파일 어디에 있어도 먼저 쓸 수 있다) */
/* NR: 5단계 직업 루트 등록 (원래 73n-law.js) */
function NR(title,ico,stages,bonus,need,branchLv,branchId){ROUTES[title]={ico,stages,bonus,need,branchLv,branchId};FAME_ID[title]=[]}
/* CF: 사건 선택창 만들기 (원래 73q-cases.js). CASE_SC 는 법조 묶음을 불러왔을 때만 있으므로 없으면 장면 이름을 그대로 쓴다 */
function CF(id,qt,sc,setup,opts){CH[id]={title:qt,grid:3,text:typeof setup==='function'?setup:()=>setup,opts:opts.map((o,i)=>({id:'c'+i,label:o[0],desc:o[1]}))};APPLY[id]={};opts.forEach((o,i)=>APPLY[id]['c'+i]=()=>{playD((EVK[id]&&EVK[id][i])||(typeof CASE_SC!=='undefined'&&CASE_SC[sc])||sc);return o[2]()})}
