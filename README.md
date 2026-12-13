# 인생 마을

한 사람의 인생을 3D 마을에서 지켜보며 재능과 직업을 키우는 게임. 게시본은 한 파일 HTML이에요.

## 3D 장면 파일 이름

`world3d/src/05-번호-설명.js` 로 짓습니다. 번호 순서대로 읽히고, 같은 장면을 여러 파일이 만들면 뒤 번호가 남습니다.
새 파일은 맨 끝 번호에 10을 더해 붙이고, 사이에 끼울 때는 비어 있는 번호(예: 0015)를 씁니다. 번호는 네 자리를 유지합니다.

## 폴더

```
src/                       게임 진행 (이벤트·선택창·직업)
src3d/                     마을 판에서 덮어쓰거나 더하는 코드
world3d/src/               3D 장면, 캐릭터 동작(02-person.js)
world3d/scene_map.json     어느 파일이 어느 장면을 만드는지 (build.py 가 알아서 갱신)
minigames/                 직업 미니게임
tools/route_modules.json   재능별로 나눠 부르는 코드 목록
assets/                    그림
routes/                    빌드할 때 생기는 재능별 코드
tests/                     점검 스크립트
_archive/                  안 쓰는 옛 파일
```

## 자동 점검

`python tools/check.py` — 빌드한 뒤 화면 없는 Chrome 에서 3D 장면 전부, 재능별 인생, 미니게임 파일을 점검해요 (5~6분). 마지막에 `✓ 문제 없음` 또는 문제 목록이 나와요. 화면 모양과 미니게임 조작은 점검하지 않아요.

## 빌드와 게시

1. `python build.py` → `village.html`, `publish-village.html` (직접 고치지 않아요)
2. 게시할 때는 `publish-village.html` 을 `index.html` 로 올려요. `routes/`, `minigames/` 는 그 안에 들어 있어 따로 안 올려요.
3. 장면 파일이 바뀌면 빌드가 Chrome(없으면 Edge)으로 장면 지도를 다시 만들어요 (1분 안팎).

---

아래는 마을 판 이전의 2D 판 설명이에요. 2D 판은 더 쓰지 않아 기본으로는 만들지 않아요(필요하면 환경 변수 `BUILD_GOD=1`). `src/` 의 코드 규칙은 지금도 참고할 수 있지만, 마을에서 뺀 직업은 2D 판에도 없어요.

# 신의 관전 (2D 판)

신이 되어 한 사람의 인생(13세~26세)을 지켜보는 도트 그림 게임. 한 파일 HTML, 외부 라이브러리 없음.

## 폴더 구조

```
src/
  style.css          스타일
  body.html          화면 뼈대
  js/                게임 코드 (파일명 숫자 순서대로 합쳐짐, 전부 하나의 전역 스코프)
    00 assets        이미지 연동 ASSET_CONFIG(폴더·확장자·페이드), 로더, 장면 이미지 레이어, 엔딩 이미지 (assets/README.md 참고)
    00 util          공용 도우미, 상수
    01 actions       행동 정의(ACT)
    02 dialogue      주인공 대사
    03 state         상태(S), 새 인생(newLife), 성격(TRAITS), 저장/불러오기
    04 obedience     행동 유효성(invalid), 순종/자유 선택(freeChoice)
    05 ai            키워드 해석(KEY, interpret)과 AI 해석 호출(선택 기능)
    06 god-actions   속삭이기, 클릭 개입(🍀⚡💭💌)
    07 season-tick   한 계절 진행(tick, advance)
    08 detail        세부 선택(DETAIL): 여행지·알바·공부·놀이 등을 고르는 패널과 효과
    09 shop-hobby-pet 쇼핑·취미·반려동물 행동, 세부 패널, 반려동물 상태(S.pet)와 돌봄비(petUpkeep)
    10 events        랜덤 이벤트 모음(EVENTS), 능력치 반영(applyFx)
    11 events-stage  구간별 추가 이벤트(중학생·군대·직장)
    12 events-hs-univ 고등학생·대학생 추가 이벤트
    13 events-love-family 연애·결혼·육아 추가 이벤트
    14 events-pet    반려동물 이벤트
    15 life-actions  상황별 인생 행동: 이별·파혼/이혼·퇴사·이직·독립·유학·편입 (lifeAction, lifeUpkeep)
    16 decisions     결정 버튼: 휴학·전과 / 사업 확장·폐업 / 승진·부업 / 상담·치료 / 새 사람 되기 / 면허·차·집 (decisionAction, decisionUpkeep)
    17 family-plan   결혼 후 가족 계획: 마음먹기·육아 준비·입양·둘이 보내기 (familyAction, familyUpkeep, arrive)
    18 politics      정치 루트: 정당 활동→지방의원→국회의원→(엔딩 에필로그)대통령 (politicsAction, politicsEpilogue)
    19 kid-play      아이와 놀기 세부 선택(나이별 잠김): 장난감·책·공놀이·놀이터·비눗방울·간식·그림
    21 tragedy       비극 칸: 사람 때리기·죽이기·가정폭력·자살하기 (tragedyRow, tragedyAction) — 직접 묘사 없이 여파·확인창·도움 안내
    22 balance       난이도 조정 BAL: 행복·멘탈 상승 감소, 만족 적응, 스트레스, 생활비
    23 bad-events    힘든 일 이벤트
    24 dark-paths    어두운 길: 도박·음주운전·바람·사기 가담·가출/잠적/은둔 + 빚 시스템(S.debt, addDebt/loseMoney/debtUpkeep)
    25 religion      종교 활동(교회·절·성당·종교 행사): 같은 종교를 4번 찾으면 세례·수계·영세, 계절·종교별 행사
    26 events-variety 다양한 새 이벤트 68개(계절·명절/시민·지역/우연/도전/구간별)
    27 clergy        성직 루트: 목사·승려, 사이비 모임(신도)·교주 루트 (clergyAction, clergyUpkeep) — 사이비는 해로운 것으로, 위험 신호·탈퇴·처벌 포함
    20 choices       강제 선택창(CH, APPLY), 갈림길 로직
    30 ending        엔딩, 사망·위기 처리
    31 render        화면 갱신(render)
    40 draw-char     도트 그리기 R(), 캐릭터 char(), 표정
    41 scenes-core   기본 장면(SC.*)
    42~49            장면 묶음: 여행/운동/놀이공원·수영장/일탈/가게/밤문화/경찰·재판·감옥
    50 family        가족, 아이와 함께
    60 frame-loop    장면 선택(idleScene), 효과(drawFx), 프레임 루프
    70 scenes-stage  중학생·군대·직장 이벤트 장면 34개 (ES 이벤트가 사용, 이름표는 파일 끝 SNAME)
    71 scenes-hs-univ 고등학생·대학생 이벤트 장면 33개
    72 scenes-love-family 연애·결혼·육아 이벤트 장면 24개
    73 scenes-detail 알바 종류·함께 놀기·휴식 장면 14개
    74 scenes-shop-hobby-pet 쇼핑·취미·반려동물 장면 13개 (petSprite: 강아지·고양이·햄스터)
    75 scenes-life   이별·이혼·퇴사·면접·독립 장면 5개
    76 scenes-decisions 결정 버튼 장면 11개
    77 scenes-family-plan 가족 계획 장면
    78 scenes-politics 정치 장면 5개 (유세·의회·토론·개표·당 사무실)
    79 scenes-kids   아이 놀이 장면 6개 (주인공+아이+배우자)
    80 scenes-tragedy 가정폭력 여파 장면(비직접 묘사)
    81 scenes-dark   어두운 길 장면 6개 (분위기만)
    82 scenes-religion 종교 장면 6개 (예배·산사·미사·연등·고요한 하루·성탄)
    83 scenes-variety  다양한 이벤트 장면 13개
    84 scenes-clergy 성직·사이비 장면 7개
    85 assets-bind   이벤트·직업·엔딩 imageId 부여, 화면 연결, 파일 목록 데이터
    86 assets-panel  그림 넣기 도우미(?assets=1: 붙여넣기·끌어다 놓기·Gemini API 자동 생성)와 폴더 변화 자동 감지
    90 init          시작 처리
assets/            Gemini 등으로 그린 이미지 폴더 (events / jobs / endings)
tools/make_test_images.py  연동 확인용 더미 이미지 생성
tests/smoke.js       브라우저 콘솔용 스모크 테스트
  (문법 오류 찾기: python -m http.server 8001 후 브라우저에서 각 src/js 파일을 fetch → new Function(코드))
server.py            로컬 서버(+ 선택적 AI 프록시)
build.py             src/ → index.html, publish-god-view.html
```

## 작업 순서

1. `src/` 안의 파일만 고친다. `index.html`, `publish-god-view.html`은 **자동 생성물**이라 직접 고치지 않는다.
2. `python build.py` 로 결과물을 만든다.
3. `python server.py` 후 http://localhost:8000 에서 확인한다.
4. `tests/smoke.js` 를 콘솔에 붙여 실행해 `"ok":true` 인지 본다.
5. 게시는 `publish-god-view.html` 을 Artifact로 올린다.

## 코드 규칙

- 새 이벤트: `10-events.js` 에서 `E(가중치, 조건, 텍스트, 효과, 후처리)` 로 추가.
- 새 선택창: `20-choices.js` 에 `CH.id = {title,text,opts}` 와 `APPLY.id = {...}` 를 한 쌍으로 추가.
- 새 행동: `01-actions.js` 의 `ACT` 와 `05-ai.js` 의 `KEY` 에 추가하고, `04-obedience.js` 의 `invalid()` 와 장면 `SC.행동` 을 맞춘다. `server.py` 의 `ACTIONS` 도 같이.
- 행동 버튼은 `renderQuick()`(08-detail.js)이 묶음(일상 / 놀기·여행 / 만남·결정 / 일탈)별로 그린다. 묶음 패널은 `DETAIL.love·life·dark`(`group:true`, 항목 하나가 곧 하나의 행동). 운동 종류·놀이공원·수영장은 각각 운동·친구와 놀기 패널 안에 있다.
- 세부 선택 추가: `08-detail.js` 의 `DETAIL.행동.opts` 에 `{id,label,desc,kw,lock,fx,text,sc}` 를 넣는다. 버튼을 누르면 패널이 뜨고, 말로 명령해도 `kw` 로 알아듣는다. 세부를 안 정하면 가능한 것 중 하나가 무작위로 걸린다.
- 상황별 버튼: `ctxBtns()`(08-detail.js)가 지금 상태(연애 중·결혼·직장·성인·대학생)에 맞을 때만 보여 준다. 되돌리기 어려운 결정(이별·이혼·퇴사)은 `06-god-actions.js issue()` 의 CONFIRM 확인창을 거친다.
- 결정 패널: `GO(act,label,desc,detail)`(15) / `GOX(..., lockFn)`(16)로 항목을 만든다. 항목이 곧 하나의 행동이며, 세부 id 는 tick 에서 `S.lastDetailId` 로 읽는다. 새 상황별 버튼은 `ctxBtns()` 에 조건과 함께 추가한다.
- 연인·배우자 동행: `60-frame-loop.js` 의 `PARTNER_SC` 에 들어 있는 장면에서는 주인공이 그려질 때 `char()`(40-draw-char.js)가 옆에 연인을 같이 그린다. 이미 연인이 나오는 데이트·가족 장면은 목록에서 뺀다. 활동 글귀·보너스는 `withPartner()`.
- 아이가 있으면 `char()`(40-draw-char.js)가 배우자와 함께 아이도 그린다: 아기=유모차(밖, `OUTDOOR_SC`)·바닥(안), 큰 아이=부부 사이. 정치 루트는 가상의 정당만 쓴다.
- 행동/세부로 정해진 장면은 같은 계절의 무작위 이벤트 장면이 덮어쓰지 않는다(10-events.js: `V.act===a` 일 때만 이벤트 장면 허용).
- 이벤트에 그림 붙이기: `ES('장면이름', 가중치, 조건, 텍스트, 효과)` 로 쓰면 이벤트가 나올 때 `SC.장면이름` 이 3.6초 재생된다. 구간 이벤트 장면은 `70-scenes-stage.js`.
- 새 장면: 해당 주제 파일(42~49)에 `SC.이름=(t,p)=>{...}`, 이름표는 `60-frame-loop.js` 의 `SNAME`.
- 성격 영향: `hasT('extro')` 처럼 확인. 효과는 `applyFx`(10-events), 행동 선택은 `freeChoice`(04-obedience), 선택 시점은 `hasT`(03-state) 로 확인.
- 해외여행: 신이 나라를 말하면 나이·돈과 상관없이 간다(`20-choices.js pickDest`). 어리면 가족 여행, 돈이 모자라면 빚지고 가서 멘탈이 깎인다. 말하지 않은 자유 행동일 때만 형편에 맞춰 고른다.
- 장면에서 주인공 옷만 바꿔 그릴 때는 `l:{me:true,shirt:...,pants:...}` 로 쓴다. 머리색·피부·성별(머리 길이)은 주인공 것을 따른다(40-draw-char.js). 옷을 통째로 새 객체로 쓰면 성별이 고정되어 버린다.
- 난이도: `22-balance.js` 의 `BAL` 한 곳에서 조정한다. 확인은 자동 시뮬레이션(평균 행복 ~70, 멘탈 ~50, 자금 ~2300, 우울/위기 경험 ~11%)으로 한다.
- 때리기·죽이기는 대상을 고른다(`HITT`·`KILLT`, 21-tragedy.js): 친구·낯선 사람·괴롭히던 사람·상사·선생님·부모님·연인(가정폭력)·군대 선후임. 대상마다 처벌 위험과 대가(해고·학교 징계·가족 단절)가 다르다. 세부 id는 tick에서 `S.curDetail` 로 읽는다.
- 이미지 연동: 이미지는 캔버스 그림 **위에** 덮이고, 없거나 실패하면 기존 도트 그림이 그대로 보인다. 폴더·확장자는 `ASSET_CONFIG`. 이벤트는 `e.uid`/`e.imageId`, 직업은 `JOB_KEY`/`TIER_KEY`, 엔딩은 `endingImageIds()`.
- 안전 원칙: 범죄·폭력·자해는 직접 묘사하지 않고 결과(처벌·후유증)로 보여 주며, 위기 때 상담 안내(109)를 띄운다. 결혼은 18세(2018년) 이후.
