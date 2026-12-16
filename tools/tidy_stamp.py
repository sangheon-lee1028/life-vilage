"""정리 저장본(world3d/tidy_bake.json) 관리.
   python tools/tidy_stamp.py          지금 장면 파일 상태를 '저장본을 만든 때'로 적는다(저장본을 다 만든 직후에 한 번)
   python tools/tidy_stamp.py --help   저장본 다시 만드는 법
   저장본 다시 만들기: 1) python tools/tidy_recv.py (받는 서버) 2) tools/_names.txt 에 장면 이름을 쉼표로 적고
   3) 헤드리스 Chrome 으로 village.html?w3dbake=1 (장면 이름은 tools/make_scene_map 지도의 r 목록) 4) 끝나면 이 도구를 인자 없이 실행.
   바뀐 장면만 다시 하려면 world3d/tidy_bake.json 에서 그 장면 항목만 지우고 _names.txt 에 그 이름만 적어 돌려도 된다(합쳐서 저장한다)."""
import os, sys, json
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, ROOT)
from build import w3d_src_hashes
if '--help' in sys.argv or '-h' in sys.argv:
    print(__doc__); sys.exit(0)
json.dump(w3d_src_hashes(), open(os.path.join(ROOT, 'world3d', 'tidy_bake_src.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('저장본 기준 시점을 지금으로 적었어요')
