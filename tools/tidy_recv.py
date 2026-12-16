"""정리 결과 받는 작은 서버(개발 전용): tools/tidy_bake.js 가 보낸 결과를 world3d/tidy_bake.json 에 합쳐 쓴다.  python tools/tidy_recv.py"""
import json, os, http.server
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'world3d', 'tidy_bake.json')
class H(http.server.BaseHTTPRequestHandler):
    def _c(self): self.send_header('Access-Control-Allow-Origin', '*'); self.send_header('Access-Control-Allow-Headers', '*')
    def do_OPTIONS(self): self.send_response(204); self._c(); self.end_headers()
    def do_POST(self):
        d = json.loads(self.rfile.read(int(self.headers['Content-Length'])))
        cur = json.load(open(P, encoding='utf-8')) if os.path.exists(P) else {}
        cur.update(d); json.dump(cur, open(P, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        self.send_response(200); self._c(); self.end_headers(); self.wfile.write(b'ok'); print('저장', len(d), '합계', len(cur), flush=True)
    def log_message(self, *a): pass
http.server.HTTPServer(('127.0.0.1', 8799), H).serve_forever()
