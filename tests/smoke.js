// 스모크 테스트: 브라우저 콘솔(또는 javascript_tool)에 통째로 붙여 넣어 실행한다.
// 인생을 여러 번 끝까지 돌리며 예외·선택창 막힘·성격 부여를 점검한다. 결과는 JSON 문자열.
(() => {
  if (typeof newLife !== 'function') return 'GAME NOT LOADED (문법 오류 가능성: 콘솔 확인)';
  const errs = [], traitCount = {};
  const LIVES = 40, MAX_STEPS = 400   /* 한 달 단위: 인생 하나가 156번 */;
  let steps = 0;
  const onErr = e => errs.push(e.message);
  window.addEventListener('error', onErr);
  for (let i = 0; i < LIVES; i++) {
    try {
      newLife();
      if (!S.traits || S.traits.length !== 2) errs.push('성격 개수 이상: ' + (S.traits && S.traits.length));
      (S.traits || []).forEach(t => traitCount[t] = (traitCount[t] || 0) + 1);
      for (let k = 0; k < MAX_STEPS && !S.over; k++) {
        if (S.pending) {
          const os = optsOf(CH[S.pending]), i0 = os.findIndex(o => !(o.lock && o.lock(S)));
          if (i0 < 0) { errs.push('선택 가능한 항목 없음: ' + S.pending); S.pending = null; continue; }
          const before = S.pending; chooseOption(i0);
          if (S.pending === before) { errs.push('선택창 안 닫힘: ' + before); break; }
        }
        else tick();
        steps++;
      }
    } catch (e) { errs.push('life ' + i + ': ' + e.message); }
  }
  window.removeEventListener('error', onErr);
  return JSON.stringify({ ok: errs.length === 0, lives: LIVES, steps, traitCount, errs: errs.slice(0, 5) });
})();
