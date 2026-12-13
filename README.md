# 인생 마을

한 사람의 인생을 3D 마을에서 지켜보며 재능과 직업을 키우는 게임. 게시본은 `publish-village.html` 한 파일과 그림 파일들이에요.
화면은 three.js(r128)로 그립니다.

## 자주 쓰는 명령

| 할 일 | 명령 |
|---|---|
| 빌드 | `python build.py` → `village.html`, `publish-village.html` |
| 자동 점검 | `python tools/check.py` (빌드까지 함께) |
| 로컬에서 열기 | `python server.py` → http://localhost:8000/village.html |
| 캐릭터 외형 보기 | `python look_viewer.py` → `look-viewer.html` |

Windows 에서 글자가 깨지면 앞에 `PYTHONUTF8=1` 을 붙입니다(PowerShell: `$env:PYTHONUTF8='1'`).
`village.html`, `publish-village.html`, `routes/` 는 자동 생성물이라 직접 고치지 않아요.

## 폴더

```
src/js/                    게임 진행: 상태, 한 달 진행, 이벤트, 선택창, 직업, 그림 연결
src3d/js/                  마을 판에서 덮어쓰거나 더하는 코드 (src/js 다음에 합쳐짐)
src/style.css · src3d/     화면 모양 (src3d/body.html 이 화면 뼈대)
world3d/src/               3D 엔진, 캐릭터, 마을, 장면
world3d/scene_map.json     어느 파일이 어느 장면을 만드는지 (build.py 가 알아서 갱신)
minigames/                 직업 미니게임
tools/route_modules.json   재능별로 나눠 부르는 코드 목록
assets/                    그림 (events / jobs / endings)
tools/                     점검·도우미 스크립트
_archive/                  안 쓰는 옛 파일
```

`src/` 에는 예전 2D 판(신의 관전) 코드가 일부 섞여 있어요. 2D 판은 더 만들지 않습니다(`BUILD_GOD=1` 로만 빌드).

## 코드가 합쳐지는 방식

- `src/js` → `src3d/js` 순서로, 각 폴더 안에서는 **파일 이름 순서**대로 합쳐져요. 전부 하나의 전역 공간을 씁니다.
- 이미 있는 함수 앞뒤에 일을 덧붙일 때는 `hookIn('tick')` 을 씁니다(`src/js/00a-hooks.js`). 직접 `tick=function(){}` 로 감싸면 나중에 불러오는 묶음 때문에 순서가 바뀔 수 있어요.
- 특정 재능에서만 쓰는 코드는 `tools/route_modules.json` 에 적어 따로 묶어요. 규칙은 `tools/ROUTE_MODULES.md`.

## 3D 장면

`world3d/src/05-번호-설명.js` 로 짓습니다. 번호 순서대로 읽히고, 같은 장면을 여러 파일이 만들면 뒤 번호가 남습니다.
새 파일은 맨 끝 번호에 10을 더해 붙이고, 사이에 끼울 때는 비어 있는 번호(예: 0015)를 씁니다. 번호는 네 자리를 유지합니다.

- 파일 전체를 `(function(){ ... })();` 하나로 감싸면 필요할 때만 만들어져 게임이 빨리 열려요.
- 새 장면은 가까운 파일(예: `05-2240-monk-top.js`)을 본떠 만듭니다. 방 만들기 `GK(...)`, 사람 `addNpc` · `k.npc`, 이름표는 파일 끝의 `PLACE_N`.
- 직업의 어느 단계에서 어느 장면을 보여 줄지는 `src3d/js/77e-stage-plan.js` 의 `SL_STAGE_PLAN`.

## 게임 내용 더하기

- **선택창**: `CH.id={title,text,opts}` 와 `APPLY.id={선택지id:()=>...}` 를 한 쌍으로. `APPLY` 에 없는 선택지는 눌러도 아무 일이 없어요(자동 점검이 잡아 줍니다).
- **옷**: `world3d/src/02b-costumes.js`.
- **미니게임**: `minigames/<id>.js` 에서 `MINIGAMES[id]={title, run(root,ctx)}` 를 등록하고, `src3d/js/89f-minigames.js` 의 `MG_LIST` 에 넣어요. 파일을 고치면 `MG_VER` 를 올립니다.
- **그림**: `assets/events|jobs|endings/이름_m.webp` · `_f.webp`. 게시할 그림은 `assets/published.txt` 에 적어요.

## 자동 점검

`python tools/check.py` — 빌드한 뒤 화면 없는 Chrome 에서 3D 장면 전부, 재능별 인생, 미니게임 파일을 점검해요. 5~10분쯤 걸리고 마지막에 `✓ 문제 없음` 또는 문제 목록이 나와요. 화면 모양, 미니게임 조작, 휴대폰 화면은 점검하지 않아요.

이미 빌드했으면 `--no-build`, 인생을 더 많이 돌리려면 `--lives 6`.

## 게시

`publish-village.html` 을 `index.html` 로 올려요. `routes/`, `minigames/` 코드는 그 안에 들어 있어 따로 올리지 않고, 그림만 별도 파일이에요. 페이지 크기 한도는 16MB 입니다.
