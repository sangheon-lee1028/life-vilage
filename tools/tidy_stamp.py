"""정리 저장본(world3d/tidy_bake.json) 관리.
   python tools/tidy_stamp.py          지금 장면 파일 상태를 '저장본을 만든 때'로 적는다(저장본을 다 만든 직후에 한 번)
   python tools/tidy_stamp.py --help   저장본 다시 만드는 법
   저장본 다시 만들기: python tools/tidy_bake_all.py [장면1,장면2]  (저장 → 게임 상태 검사 → 틀린 장면 제외까지 한 번에)
   인자 없이 돌리면 전체, 이름을 적으면 그 장면만 다시 한다."""
import os, sys, json
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, ROOT)
from build import w3d_src_hashes
if '--help' in sys.argv or '-h' in sys.argv:
    print(__doc__); sys.exit(0)
json.dump(w3d_src_hashes(), open(os.path.join(ROOT, 'world3d', 'tidy_bake_src.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('저장본 기준 시점을 지금으로 적었어요')
