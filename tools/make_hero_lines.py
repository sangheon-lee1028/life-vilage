"""주인공 대사 표를 게임 파일로 만든다.  python tools/make_hero_lines.py [--check]
 tools/hero/events.tsv · scenes.tsv : 게임에서 뽑아 둔 사건·장면 목록 (번호/이름, 내용)
 tools/hero/lines/ev*.txt : 번호|대사                 (사건 번호는 events.tsv 첫 칸)
 tools/hero/lines/sc*.txt : 장면|대사1|대사2          (나이로 나누면  장면|학생1|학생2||어른1|어른2)
 결과: src3d/js/99zzzz-hero-data.js . --check 는 빠진 것과 잘못 적은 것만 알려 준다."""
import glob, io, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'tools', 'hero')


def rows(path):
    with io.open(path, encoding='utf-8') as f:
        for i, line in enumerate(f, 1):
            line = line.rstrip('\r\n')
            if line.strip() and not line.startswith('#'):
                yield i, line


events = {}
for _, line in rows(os.path.join(D, 'events.tsv')):
    p = line.split('\t')
    events[int(p[0])] = p[1]
scenes = [line.split('\t')[0] for _, line in rows(os.path.join(D, 'scenes.tsv'))]

ev, sc, bad = {}, {}, []
for f in sorted(glob.glob(os.path.join(D, 'lines', 'ev*.txt'))):
    for i, line in rows(f):
        k, _, v = line.partition('|')
        if not k.isdigit() or int(k) not in events or not v.strip():
            bad.append('%s:%d %s' % (os.path.basename(f), i, line[:40]))
        elif int(k) in ev:
            bad.append('%s:%d 번호 %s 두 번' % (os.path.basename(f), i, k))
        else:
            ev[int(k)] = v.strip()
known = set(scenes)
for f in sorted(glob.glob(os.path.join(D, 'lines', 'sc*.txt'))):
    for i, line in rows(f):
        k, _, v = line.partition('|')
        groups = [[x.strip() for x in g.split('|') if x.strip()] for g in v.split('||')]
        if k not in known and not k.startswith('travel_'):
            bad.append('%s:%d 모르는 장면 %s' % (os.path.basename(f), i, k))
        elif k in sc:
            bad.append('%s:%d 장면 %s 두 번' % (os.path.basename(f), i, k))
        elif not all(groups) or len(groups) > 2:
            bad.append('%s:%d 대사 없음 %s' % (os.path.basename(f), i, k))
        else:
            sc[k] = groups if len(groups) == 2 else groups[0]

miss_ev = [n for n in events if n not in ev]
miss_sc = [k for k in scenes if k not in sc]
print('사건 %d/%d · 장면 %d/%d · 잘못 %d' % (len(events) - len(miss_ev), len(events), len(scenes) - len(miss_sc), len(scenes), len(bad)))
for b in bad[:30]:
    print('  ', b)
if miss_ev:
    print('  빠진 사건(앞 10):', miss_ev[:10])
if miss_sc:
    print('  빠진 장면(앞 10):', miss_sc[:10])

if '--check' not in sys.argv:
    by_key = {}
    for n in sorted(ev):
        by_key.setdefault(events[n], ev[n])
    js = ('/* tools/make_hero_lines.py 가 만든 파일 — 직접 고치지 말고 tools/hero/lines 를 고칠 것 */\n'
          'const HERO_EV=%s;\nconst HERO_SC=%s;\n') % (
        json.dumps(by_key, ensure_ascii=False, separators=(',', ':')),
        json.dumps(sc, ensure_ascii=False, separators=(',', ':')))
    io.open(os.path.join(ROOT, 'src3d', 'js', '99zzzz-hero-data.js'), 'w', encoding='utf-8', newline='\n').write(js)
