/* 2026-12-01 자동 점검 노란 경고 정리: 없는 직업(의사·연예인)·없는 이야기(대법관 취임·치안감의 개혁·대형 화재 지휘)에 장면을 잇던 줄 */
/* 74a-ev-basic.js */
EVS('의사','나쁜 소식 전하기','counsel_room|dim|lamp+chatbub|상담실');
EVS('의사','당직과 가족','hospital_ward|night|bed+phone|당직 밤');
EVS('의사','의사 선생님도 아프세요','clinic||chatbub+plant|진료실');
EVS('의사','비밀 하나만요','counsel_room||lamp+chat|비밀 상담');
EVS('의사','명의 특집 방송','tv_studio||camera+spot+flash|명의 특집');
EVS('의사','해외 의료 봉사','volunteer||crate+crowd+suitcase|의료 봉사');
EVS('의사','AI 진단 도구','work_lab||screen+server|AI 진단');
EVS('의사','의대생 실습 지도','hospital||team+board|실습 지도');
EVS('의사','개원 제안','work_corp||docs+boss+money|개원 제안');
EVS('의사','응급 회진 중 만난 노인','hospital_ward|night|bed+lamp+moon|새벽 회진');
EVS('의사','의학 논문의 기회','library||books+docs+desk|논문');
EVS('의사','환자의 SNS 후기','clinic||phone+chatbub+heart|환자 후기');
EVS('의사','첫 당직','er_ward|night|alarm+phone|첫 당직');
EVS('의사','레지던트의 밤','op_room|night|lamp+clock|레지던트의 밤');
EVS('의사','명의의 한 사례','op_room||spot+team|한 사례');
EVS('의사','방송이 알아본 명의','tv_studio||camera+flash+star|방송 출연');
/* 74b-ev-new1.js */
EVS('연예인','국민 스타','red_carpet||flash+confetti+carpet|국민 스타');
EVS('연예인','연습실의 새벽','star_practice|night|lamp+dust+clock|새벽 연습');
EVS('연예인','예능 출연 섭외','tv_studio||camera+boss+docs|예능 섭외');
EVS('연예인','드라마 오디션','work_set||boss+camera+clock|오디션');
EVS('연예인','화보 촬영','work_photo||camera+flash+spot|화보');
EVS('연예인','소문과 악플','star_practice|dim|phone+chatbub+alarm|악플');
EVS('연예인','콘서트 개최','concert_hall||spot+neon+crowd|콘서트');
EVS('연예인','광고 계약','work_corp||docs+boss+money|광고 계약');
EVS('연예인','팬미팅','concert_hall||heart+crowd+balloon|팬미팅');
EVS('연예인','해외 팬 사인회','airport||flag+crowd+suitcase|사인회');
EVS('연예인','시상식 후보','red_carpet||flash+trophy+carpet|시상식');
EVS('연예인','앨범 녹음','work_record||lamp+mic+screen|녹음');
EVS('연예인','예능 고정 출연','tv_studio||camera+clap+star|고정 출연');
EVS('연예인','영화 오디션 합격','film_set||clap+confetti+camera|오디션 합격');
EVS('연예인','스캔들 위기','red_carpet|dim|flash+press+alarm|스캔들');
EVS('연예인','팬 서포트 이벤트','park||balloon+heart+crowd|팬 서포트');
EVS('연예인','월말 평가','star_practice||boss+clock+board|월말 평가');
EVS('연예인','데뷔 후 첫 방송','music_show||spot+camera+flash|첫 방송');
EVS('연예인','첫 히트작','red_carpet||confetti+star+flash|히트작');
EVS('연예인','톱스타의 갈림길','red_carpet|dim|spot+star+chatbub|갈림길');
/* 74d-ev-law.js */
EVS('판사','대법관 취임','supreme_court||flag+clap+carpet|대법관 취임');
EVS('경찰관','치안감의 개혁','police_hq||flag+board+boss|개혁||police');
EVS('소방관','대형 화재 지휘','fire_scene|dim|fire+smoke+alarm+board|화재 지휘');
/* 74g-ev-newrooms.js */
EVO('경찰관','치안감의 개혁','briefing_room||flag+board+boss|개혁||police');
EVO('연예인','연습실의 새벽','dance_studio|night|lamp+dust+clock|새벽 연습');
EVO('연예인','월말 평가','dance_studio||boss+clock+board|월말 평가');
EVO('연예인','소문과 악플','dressing_room|dim|phone+chatbub+alarm|악플');
EVO('연예인','광고 계약','meeting_room||docs+boss+money|광고 계약');
EVO('연예인','스캔들 위기','lobby|dim|flash+press+alarm|스캔들');
EVO('연예인','데뷔 후 첫 방송','backstage||spot+camera+flash|첫 방송');
EVO('연예인','예능 출연 섭외','meeting_room||camera+boss+docs|예능 섭외');
/* 74h-ev-newrooms2.js */
EVO('판사','대법관 취임','justice_plaza||flag+clap+carpet|대법관 취임');
/* 2026-12-01 이후: 대법관 취임·치안감의 개혁·대형 화재 지휘는 이야기를 새로 만들어 장면 연결 줄을 원래 자리로 되돌렸다 */
