/* ===== 🎬 이벤트 전용 장면 목록 =====
 * EVS(직업, 이벤트 제목 일부, '기본장면|분위기|소품+소품|팻말|포즈|옷')
 *  - 기본장면: 이미 있는 3D 장면 이름   - 분위기: night·dim·space 또는 빈칸
 *  - 소품: 05-0840-variants.js 의 VKITS 이름 (tint:rrggbb 로 색 조명)   - 팻말: 장면 속 작은 안내 문구
 * 결과: 이벤트마다 도입 장면 1개 + 선택지별 장면 3개(능력치에 따라 카메라·소품·분위기가 달라진다) */
const EVD=[],EVV=[],EVMISS=[];
function EVS(job,qt,spec){EVD.push([job,qt,spec])}
function EVGAP(job,sib){EVD.push(['-',job,sib])}   // 지운 사건의 빈자리: 같은 묶음의 다른 사건(sib)이 생길 때 번호를 써서 뒤 장면 번호(표정 표)가 밀리지 않게
function EVC(key,spec){EVD.push([null,'case_'+key,spec])}   // 사건(case) 이벤트: id 로 연결
/* 이미 적은 장면을 새 방으로 바꾼다: 제목 조각이 들어간 첫 줄의 설정을 통째로 바꿈 */
function EVO(job,frag,spec){const r=EVD.find(x=>x[0]===job&&x[1].includes(frag));if(r)r[2]=spec;else{EVMISS.push('EVO '+job+'|'+frag);EVO_WAIT.push([job,frag,spec])}}
/* 아직 없는 줄을 고치려던 EVO 는 기억해 두었다가, 재능별 묶음을 불러와 줄이 생기면 다시 적용한다(97b) */
const EVO_WAIT=[];
function evoRetry(){for(let i=0;i<EVO_WAIT.length;i++){const [job,frag,spec]=EVO_WAIT[i],r=EVD.find(x=>x[0]===job&&x[1].includes(frag));if(!r)continue;r[2]=spec;EVO_WAIT.splice(i--,1);const mi=EVMISS.indexOf('EVO '+job+'|'+frag);if(mi>=0)EVMISS.splice(mi,1)}}
function EVOC(key,spec){const r=EVD.find(x=>x[1]==='case_'+key);if(r)r[2]=spec;else EVMISS.push('EVOC '+key)}
