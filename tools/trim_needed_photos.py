"""필요한 사진 목록 정리: 겹치거나 특별하지 않은 칸을 뺀다. 이미 올린 사진(파일이 있는 칸)은 지우지 않고 그대로 둔다."""
import json, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(R, 'needed-photos.html')
s = open(P, encoding='utf-8').read()
i = s.index('const G=') + 8
G, end = json.JSONDecoder().raw_decode(s[i:])
have = {k: {f.rsplit('.', 1)[0] for f in os.listdir(os.path.join(R, 'assets', k))} for k in ('events', 'jobs', 'endings')}
DROP = {
 # 같은 장면이 두 번 들어 있던 것
 'sportsdayball': '체육대회 공놀이(공놀이·이어달리기와 겹침)', 'sportsdayrest': '체육대회 구경', 'tripdance': '수학여행 춤(장기자랑과 겹침)', 'tripcheer': '수학여행 응원',
 'gradletter': '졸업식 편지', 'gradalone': '졸업식 혼자', 'gradfriends': '졸업식 뒤풀이(졸업식 가족과 겹침)', 'sidedelivery': '배달 부업', 'hangout': '친구와 놀기(절친과 놀기와 겹침)',
 'pcjob': 'PC방 알바', 'clinic': '병원 진료(병원과 겹침)', 'checkup': '건강검진(재검 MRI와 겹침)', 'pulpit': '교회 설교(교회와 겹침)', 'lantern': '연등', 'storybook': '동화책(아이 재우기와 겹침)',
 'dateriver': '강변 산책(노을 산책과 겹침)', 'datebook': '북카페', 'datepicnic': '공원 피크닉', 'lunch': '데이트 점심(카페 데이트와 겹침)', 'gwating': '과팅(소개팅과 겹침)', 'campusdate': '캠퍼스 데이트',
 'handhold': '손잡고 걷기', 'petwalk': '반려견 산책', 'petplay': '반려동물과 놀기', 'sprint': '달리기(마라톤과 겹침)', 'sportstrain': '운동 훈련',
 # 흔한 일상이라 특별하지 않은 것
 'stockbuy': '주식 매수', 'carfine': '과속 단속', 'licenseschool': '운전면허 학원', 'cargarage': '정비소', 'festbooth': '축제 반 부스',
 'ill_flu': '독감 몸살', 'voting': '투표', 'partyroom': '당사', 'weddingguest': '친구 결혼식 하객',
 'nightstudy': '야간 자율학습', 'exam': '시험 보는 날', 'cafeteria': '급식 시간', 'debate': '토론 수업', 'skipclass': '수업 땡땡이', 'lecture': '대형 강의', 'teamproject': '팀플', 'labclass': '실험 수업', 'tutor': '과외', 'dept': '학과 실습',
 'dormnight': '기숙사의 밤', 'cram': '벼락치기 밤샘', 'housework': '집안일', 'familytalk': '가족과 대화', 'makeup': '화장', 'rest': '푹 쉬는 날', 'room': '방에서 보내는 하루', 'phone': '폰 보며 뒹굴기', 'typhoon': '태풍 오는 날',
 'mess': '군대 식당', 'guardnight': '불침번', 'visit': '군대 면회', 'leave': '휴가',
 'bubbles': '비눗방울', 'bookshop': '서점', 'library': '도서관', 'fleamarket': '플리마켓', 'shopmall': '쇼핑몰', 'fieldtrip': '현장학습', 'blooddrive': '헌혈', 'fangoods': '팬 굿즈',
 'studygroup': '스터디 모임', 'mbti': 'MBTI 열풍', 'boardgame': '보드게임 카페', 'bffhang': '절친과 놀기',
 'angerclass': '분노 조절 교육', 'schoolsuspend': '출석 정지 반성문', 'pr_gang': '목소리 큰 무리', 'pr_visit': '면회실', 'pr_ward': '치료 병동',
 'delivery': '배달 알바', 'convstore': '편의점 알바', 'fire_scene': '소방관 화재 현장(일터 장면)', 'patrol': '경찰관 야간 순찰(일터 장면)',
}
n0 = sum(len(g[2]) for g in G) * 2
out, removed, kept = [], [], []
for t, k, its in G:
    keep = []
    for a, b in its:
        if a in DROP and not ((a + '_m') in have[k] or (a + '_f') in have[k]):
            removed.append(b)
        else:
            if a in DROP: kept.append(b)
            keep.append([a, b])
    if keep: out.append([t, k, keep])
s = s[:i] + json.dumps(out, ensure_ascii=False) + s[i + end:]
open(P, 'w', encoding='utf-8').write(s)
n1 = sum(len(g[2]) for g in out) * 2
print('before', n0, 'after', n1, 'removed items', len(removed))
print('이미 사진이 있어 남긴 칸:', ', '.join(kept))
