# 한 번도 안 나오던 장면 51개 정리 (500판 시뮬레이션 기준)

단계 번호는 `scene_stage.json` 과 같다. 0 중학교 · 1 고등학교 · 2 대학·군대 · 3 직장.
이 표는 '처음 쓰이는 단계'라서, 단계가 가까워질 때 장면을 미리 만드는 데만 쓰인다.

## 정리한 것
- 합침: `apt_elev`, `apt_staff` → `apt_carry` (이웃 할머니 결과 장면 3개를 1개로)
- 지움: `face_lab` (개발 확인용 진열 장면, 게임에서 쓰이지 않음)

## 단계 분류 (표가 비어 있던 장면만 채움)
- 0 중학교: school_committee · school_service · school_suspend · anger_class · fight_hit · school_stage
- 1 고등학교: olympic_home
- 2 대학·군대: campus_fest · date_gallery · moving · home_oneroom · home_share · beauty_clinic · dubaichoco_shop · driving_school · car_drive · car_fender · car_garage
- 3 직장: kidsroom · work_corp · work_tattoo · work_florist · work_zoo · shop_shop · cc_fest · chef_contest · celeb_wed · photo_wedding · op_room · road · ocean_floor · moon_surface · cathedral

## 이미 다른 값이 있어 그대로 둔 것
- teen_runway 1 (분류는 중학교) · smoke_alley 0 (분류는 고등학교) · trip_room 0 (분류는 대학) · office 2 (분류는 직장)

## 애매하거나 확인하지 못해 넣지 않은 것
- podium · mbti · jobfair · dui_night · ill_eye · ill_checkup · intro_stage
- home_study · apt_corridor · home_jeonse (직업 이벤트·층간소음 이벤트가 실제로 쓰고 있어서 지우면 안 된다)

## 정리(장면 합치기·지우기)
- 지운 장면(한 번도 못 나옴): moving(이사: 부르는 이벤트 없음), car_drive · car_fender · car_garage(차 구매가 없어 S.car 가 켜지지 않음), dui_night(같은 이유).
- 합친 장면: apt_corridor → apt_carry (같은 복도, 물체 115·112개/크기 20x15). lt_elder 이벤트도 apt_carry 를 쓴다.
- 화면으로 비교해서 합치지 않은 것: ill_*(CT·치과 의자 등 소품이 제각각), 학교 3종, 아이 방 3종, 미용 3종, 방송·촬영장, rs_*, orb_*.
- intro_stage 는 소개 시트(96-intro-sheet.js)가 쓰는 화면이라 지우지 않았다.
- office: 2 → 3 (직장 장면). teen_runway 은 1(고등학교) 그대로 둔다(청소년 모델 3단계, 13~18살).
- gravesite: 성묘 이벤트(seongmyo: 부모·조부모를 잃은 뒤 가을 추석)와 명절 선택지(grave)에서만 나온다. 조건이 좁은 정상 장면이라 유지.

## 직업 이벤트 장면 한 번 보장 (src3d/js/99zzzzzzzz-life-flow.js (구역 7))
- flight_simulator · tarmac · sky_terrace · home_study · orchestra_rehearsal · wine_auction · op_room · ocean_floor · everest_base · everest_summit · chef_contest · film_set · photo_wedding: 그 직업이 되면 장면당 직업 이야기 1개를 평생 한 번 꺼낸다(48b 에서 뺀 이야기도, 그 장면을 쓰는 게 그것뿐이면 꺼냄).
- moon_surface(NASA 연구원 '달 표면의 첫 발자국'), sf_northraid(특수부대 '북부 급습 작전'): 승진 단계와 상관없이 볼 수 있게 전용 이야기를 새로 넣음.
- 합치기: campus_fest/campus_fair, physio_room/storyboard_room/waiting_room/briefing_room, school_exam/som_study 를 화면으로 비교했으나 서로 다른 장면이라 합치지 않음(물체 수가 비슷한 건 우연).
