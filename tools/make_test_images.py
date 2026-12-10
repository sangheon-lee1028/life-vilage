"""테스트용 더미 PNG 를 만든다(연동 확인용). 사용: python tools/make_test_images.py study:events job_doctor:jobs ending_default:endings
 - 16:9 단색 그라데이션에 id 글자 대신 색만 칠한다. 실제 그림은 Gemini 로 만든 파일로 바꿔 넣으면 된다. 확인 후 지워도 된다."""
import sys, zlib, struct, os
def png(path, w, h, c1, c2):
    rows = b''
    for y in range(h):
        t = y / (h - 1); r = int(c1[0]+(c2[0]-c1[0])*t); g = int(c1[1]+(c2[1]-c1[1])*t); b = int(c1[2]+(c2[2]-c1[2])*t)
        rows += b'\x00' + bytes([r, g, b]) * w
    def chunk(t, d): return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(rows)) + chunk(b'IEND', b''))
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
for i, a in enumerate(sys.argv[1:]):
    name, kind = a.split(':'); os.makedirs(os.path.join(root, kind), exist_ok=True)
    png(os.path.join(root, kind, name + '.png'), 320, 180, (200 - i * 40 % 150, 90 + i * 30 % 120, 160), (30, 40 + i * 20 % 100, 90 + i * 40 % 150))
    print('made', kind, name)
