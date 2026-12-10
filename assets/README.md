# assets — Gemini 일러스트 넣는 곳

## 가장 쉬운 방법 (자동 반영)

1. `python server.py` 로 게임을 켜고 `http://localhost:8000/?assets=1` 을 엽니다.
2. 화면 위쪽 **"다음에 넣을 그림"** 카드가 지금 필요한 그림을 알려 줘요.
3. `📋 Gemini용 글 복사` → Gemini에 붙여 넣어 그림을 만듭니다.
4. 만든 그림을 **Ctrl+V 로 붙여넣기**(또는 끌어다 놓기) → 이 서버가 알아서 올바른 이름으로 `assets/` 폴더에 저장하고 **다음 그림**으로 넘어가요.
5. 게임 화면은 **새로고침 없이** 저장된 그림을 바로 보여 줍니다. (png·jpg·webp 모두 인식, Pillow 가 설치돼 있으면 webp 로 자동 변환)

폴더에 직접 파일을 넣어도 됩니다. 서버가 5초마다 폴더를 확인해서 새 파일·바뀐 파일·지운 파일을 새로고침 없이 반영해요.

### Gemini API 로 완전 자동 (선택)
Gemini API 키가 있으면 사람이 붙여넣지 않아도 서버가 직접 그려서 저장합니다.
```
set GEMINI_API_KEY=내키          (PowerShell: $env:GEMINI_API_KEY="내키")
python server.py
```
`?assets=1` 화면에 **🎨 Gemini API 로 자동 생성** 칸이 나타나요. 없는 그림을 앞에서부터 N장 만들어 저장합니다(요금이 생길 수 있어 시작 전에 확인창이 떠요).
키는 서버(내 컴퓨터)의 환경변수로만 쓰이고 화면·코드·게시 파일에는 들어가지 않습니다. 모델 이름은 `GEMINI_IMAGE_MODEL` 로 바꿀 수 있어요(기본 `gemini-2.5-flash-image`).

### 남자·여자 그림 (id 뒤에 _m / _f)
주인공 성별에 맞춰 `ending_default_m.webp`(남), `ending_default_f.webp`(여) 를 먼저 찾고, 없으면 성별 없는 공용 `ending_default.webp` 를 씁니다.
그림 넣기 화면은 모든 그림을 남/여 두 줄로 보여 주고, Gemini용 글에도 주인공 성별이 자동으로 들어갑니다.

---

```
assets/
  events/    이벤트·장면 그림   (예: study.webp, campus.webp, ev_16dggl.webp)
  jobs/      직업 그림         (예: job_doctor.webp, tier_large_corp.webp)
  endings/   엔딩 그림         (예: ending_default.webp, ending_job_doctor.webp)
```

파일 이름 = **imageId**, 확장자는 `src/js/00-assets.js` 맨 위 `ASSET_CONFIG` 에서 한 번에 바꿉니다(`.webp` / `.png` / `.jpg`).
폴더 경로(`base`)와 페이드인 시간(`fadeMs`), 경고 켜기/끄기(`warn`)도 같은 곳입니다.

그림 비율은 **16:9** (예: 1280×720)를 권장해요. 화면에 꽉 차게(cover) 들어갑니다.

## 어떤 파일이 필요한지 보기

게임 주소 끝에 `?assets=1` 을 붙여서 열면(예: `http://localhost:8000/?assets=1`) **전체 파일 목록**이 나옵니다.
- `🔍 존재 여부 검사` : 지금 폴더에 있는 파일(✅)과 없는 파일(❌)을 표시
- `📋 마크다운 복사` : 체크리스트로 복사 (Gemini 작업 목록으로 쓰기 좋아요)
- `📄 JSON 보기` : 경로까지 들어 있는 목록(JSON)을 글상자에 보여 줘요. 복사해서 `asset-manifest.json` 으로 저장하세요
- 게임을 하다가 없는 파일이 나오면 개발자 콘솔에 `[이미지 없음] ./assets/...` 경고가 한 번씩 뜹니다. `assetReport()` 를 콘솔에 치면 지금까지 없던 파일을 표로 보여 줍니다.

## imageId 규칙

### events/ — 두 가지 방식을 섞어 써도 됩니다
1. **장면 이름** (예: `study`, `campus`, `street`, `bowling`, `airport` …): 그 장면이 나올 때마다 쓰는 **공용 그림**. 하나 그리면 그 장면을 쓰는 이벤트 여러 개에 한꺼번에 적용돼요. (장면 약 230개)
2. **이벤트별 고유 id** (`ev_xxxxxx`): 이벤트 하나만을 위한 **전용 그림**. 있으면 장면 이름 그림보다 **먼저** 쓰입니다. (이벤트 약 600개)
3. 행동 변형: `travel_jp` `travel_eg` … (여행 나라), `exercise_gym` `exercise_soccer` … (운동 종류), `startup_cafe` … (가게 종류). 없으면 `travel` `exercise` `startup` 으로 내려갑니다.

우선순위: `이벤트 전용(ev_…)` → `장면 이름` → **기존 도트 그림**

> 이벤트 id(`ev_…`)는 이벤트 문구 코드로 만든 값이라 문구 코드를 고치면 바뀔 수 있어요. 목록은 `?assets=1` 에서 항상 최신으로 볼 수 있습니다.

### jobs/ — 직업·회사
- 직업: `job_doctor` `job_pharmacist` `job_nurse` `job_lawyer` `job_developer` `job_pastor` `job_monk` … (전체는 목록 참고)
- 회사 종류: `tier_large_corp` `tier_foreign_corp` `tier_public_corp` `tier_mid_corp` `tier_small_corp` `tier_startup` `tier_freelancer` `tier_politics` `tier_religion` `tier_practice`
- 직업 일상 화면(출근해서 일하는 평소 모습)에 보입니다. 우선순위: `job_…` → `tier_…` → 장면 그림 → 기존 도트 그림

### endings/ — 엔딩
- 죽음·위기: `ending_order` `ending_self` `ending_crisis` `ending_death`
- 직업별: `ending_job_doctor` … → 없으면 `ending_tier_…` → `ending_job`
- 가게: `ending_biz_cafe` … → `ending_biz`
- 그 외: `ending_prison` `ending_prep` `ending_prep_artist` `ending_trainee` `ending_grad` `ending_univ` `ending_army` `ending_savings` `ending_hunt` `ending_lost`
- 마지막 보루: `ending_default` (이것 하나만 만들어도 모든 엔딩에 그림이 나와요)

## 처음에는 이렇게 시작하면 좋아요
1. `ending_default`, 대표 직업 몇 개(`job_…`), 자주 보는 장면(`room`, `school`, `campus`, `office`, `street`) 부터
2. 장면 이름 그림을 채워 나가기 → 대부분의 이벤트가 그림을 갖게 됩니다
3. 특별히 살리고 싶은 이벤트만 `ev_…` 전용 그림 추가

## 게시(Artifact)에 이미지도 함께 올리려면
브라우저에서 만든 `publish-god-view.html` 과 `assets/…` 파일을 같이 올려야 해요. 게시 도구의 `files` 로 `assets/events/study.webp` 처럼 같은 상대 경로를 지정해 올리면 됩니다.
(이미지가 하나도 없어도 게임은 기존 그림으로 정상 동작합니다.)

## 로컬 실행
`python server.py` 후 http://localhost:8000 — `/assets/` 아래의 이미지 파일(webp/png/jpg/gif/svg/avif)만 서빙하고, 그 밖의 경로는 막혀 있어요.
연동 테스트용 더미 이미지: `python tools/make_test_images.py study:events job_doctor:jobs ending_default:endings` (확인 후 지워도 됩니다).
