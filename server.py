"""인생 마을 - 로컬 서버.
실행: python server.py   → http://localhost:8000

  · 게임 화면과 ./assets/ 이미지를 내보낸다.
  · 이미지 넣기: 게임의 "?assets=1" 화면에서 붙여넣기/끌어다 놓기 하면 이 서버가 assets/ 폴더에 저장한다.
  · (선택) 그림 자동 생성: 환경변수 GEMINI_API_KEY 를 설정하면 "?assets=1" 화면에서 Gemini API 로 누락된 그림을 만든다.
      GEMINI_IMAGE_MODEL (기본 gemini-2.5-flash-image) 로 모델 이름을 바꿀 수 있다. 키는 코드나 파일에 적지 말고 환경변수로만 둔다.
  · (선택) 저장 형식: 환경변수 ASSET_EXT (기본 .webp). Pillow 가 설치돼 있으면 그 형식으로 변환해 저장하고, 없으면 받은 형식 그대로 저장한다.
"""
import base64, json, os, re, urllib.request, urllib.error
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit, parse_qs

ROOT = Path(__file__).parent
GKEY = os.environ.get("GEMINI_API_KEY", "")
GMODEL = os.environ.get("GEMINI_IMAGE_MODEL", "gemini-2.5-flash-image")
WANT_EXT = os.environ.get("ASSET_EXT", ".webp").lower()
ASSET_KINDS = ("events", "jobs", "endings")
MAX_UPLOAD = 12 * 1024 * 1024
# ---------------------------------------------------------------- 이미지 저장/목록/생성
MIME = {".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
        ".gif": "image/gif", ".svg": "image/svg+xml", ".avif": "image/avif"}

def sniff_ext(b):
    if b[:8] == b"\x89PNG\r\n\x1a\n": return ".png"
    if b[:3] == b"\xff\xd8\xff": return ".jpg"
    if b[:4] == b"RIFF" and b[8:12] == b"WEBP": return ".webp"
    return None

def valid_id(kind, id_):
    return kind in ASSET_KINDS and re.fullmatch(r"[A-Za-z0-9_\-]{1,80}", id_ or "") is not None

def save_asset(kind, id_, data):
    """받은 이미지를 assets/{kind}/{id}{확장자} 로 저장한다. 같은 id 의 이전 파일(다른 확장자)은 지운다."""
    ext = sniff_ext(data)
    if not ext:
        raise ValueError("PNG·JPG·WEBP 이미지가 아니에요")
    try:  # Pillow 가 있으면 원하는 형식(기본 webp)으로 변환·축소
        from PIL import Image
        import io
        if WANT_EXT in (".webp", ".png", ".jpg") and ext != WANT_EXT:
            im = Image.open(io.BytesIO(data)).convert("RGB")
            im.thumbnail((1600, 900))
            buf = io.BytesIO()
            im.save(buf, {".webp": "WEBP", ".png": "PNG", ".jpg": "JPEG"}[WANT_EXT], quality=88)
            data, ext = buf.getvalue(), WANT_EXT
    except ImportError:
        pass
    d = ROOT / "assets" / kind
    d.mkdir(parents=True, exist_ok=True)
    for e in MIME:
        old = d / (id_ + e)
        if old.exists(): old.unlink()
    (d / (id_ + ext)).write_bytes(data)
    return ext

def list_assets():
    out = {}
    for k in ASSET_KINDS:
        d = ROOT / "assets" / k
        out[k] = {f.stem: f.suffix.lower() for f in d.glob("*") if f.is_file() and f.suffix.lower() in MIME} if d.exists() else {}
    return out

def gemini_image(prompt):
    """Gemini API 로 그림 한 장을 받아 온다(키는 환경변수 GEMINI_API_KEY)."""
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{GMODEL}:generateContent"
    def call(cfg):
        body = json.dumps({"contents": [{"parts": [{"text": prompt}]}], "generationConfig": cfg}).encode()
        req = urllib.request.Request(url, data=body, headers={"x-goog-api-key": GKEY, "content-type": "application/json"})
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.load(r)
    try:
        data = call({"responseModalities": ["TEXT", "IMAGE"], "imageConfig": {"aspectRatio": "16:9"}})
    except urllib.error.HTTPError as e:
        if e.code != 400: raise
        data = call({"responseModalities": ["TEXT", "IMAGE"]})  # 비율 옵션을 모르는 모델이면 옵션 없이 다시
    for c in data.get("candidates", []):
        for p in c.get("content", {}).get("parts", []):
            inl = p.get("inlineData") or p.get("inline_data")
            if inl and inl.get("data"):
                return base64.b64decode(inl["data"])
    raise RuntimeError("응답에 이미지가 없어요 (안전 필터에 걸렸을 수 있어요)")

class H(BaseHTTPRequestHandler):
    def _send(self, code, body, ctype="application/json; charset=utf-8"):
        b = body if isinstance(body, bytes) else body.encode()
        self.send_response(code); self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(b))); self.send_header("Cache-Control", "no-store")
        self.end_headers(); self.wfile.write(b)

    def _page(self, f):
        """화면(html)을 보낼 때 '이 서버에는 그림 도우미·AI 가 있다'는 표시를 머리에 넣는다.
        게임이 /api/status 를 따로 물어보지 않아도 되므로, 서버 없이 열 때 404 가 나지 않는다."""
        b = f.read_bytes()
        flag = ('<script>window.__LIFE_SRV=' + json.dumps({"gemini": bool(GKEY), "assets": True}) + ';</script>').encode()
        i = b.find(b"<head>")
        return b[:i + 6] + flag + b[i + 6:] if i >= 0 else flag + b

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/api/status":
            return self._send(200, json.dumps({"gemini": bool(GKEY), "assets": True}))
        if path == "/api/assets":
            return self._send(200, json.dumps(list_assets()))
        if path.startswith("/assets/"):
            return self._asset(path)
        if path in ("/needed-photos.html", "/village.html"):
            return self._send(200, self._page(ROOT / path.lstrip("/")), "text/html; charset=utf-8")
        if path in ("/", "/index.html"):
            return self._send(200, self._page(ROOT / "index.html"), "text/html; charset=utf-8")
        self._send(404, "not found", "text/plain")

    def _asset(self, path):
        # ./assets/ 아래의 이미지 파일만 내보낸다(상위 폴더로 나가는 경로는 막는다).
        rel = unquote(path)[len("/assets/"):]
        root = (ROOT / "assets").resolve()
        f = (root / rel).resolve()
        if root not in f.parents or f.suffix.lower() not in MIME or not f.is_file():
            return self._send(404, "not found", "text/plain")
        return self._send(200, f.read_bytes(), MIME[f.suffix.lower()])

    def _body(self, limit):
        n = int(self.headers.get("Content-Length", 0))
        if n > limit: return None
        return self.rfile.read(n)

    def do_POST(self):
        sp = urlsplit(self.path); path = sp.path; q = parse_qs(sp.query)
        try:
            if path == "/api/asset":   # 이미지 저장 (다른 사이트에서 몰래 못 쓰게 사용자 지정 헤더 필요)
                if self.headers.get("X-Asset-Upload") != "1": return self._send(403, json.dumps({"ok": False, "error": "forbidden"}))
                kind, id_ = (q.get("kind") or [""])[0], (q.get("id") or [""])[0]
                if not valid_id(kind, id_): return self._send(400, json.dumps({"ok": False, "error": "잘못된 이름이에요"}))
                data = self._body(MAX_UPLOAD)
                if data is None: return self._send(413, json.dumps({"ok": False, "error": "파일이 너무 커요 (12MB 이하)"}))
                ext = save_asset(kind, id_, data)
                return self._send(200, json.dumps({"ok": True, "ext": ext}))
            if path == "/api/gen":     # Gemini API 로 그림 생성 후 저장
                if self.headers.get("X-Asset-Upload") != "1": return self._send(403, json.dumps({"ok": False, "error": "forbidden"}))
                if not GKEY: return self._send(400, json.dumps({"ok": False, "error": "GEMINI_API_KEY 가 설정되지 않았어요"}))
                req = json.loads(self._body(20000) or b"{}")
                kind, id_, prompt = req.get("kind", ""), req.get("id", ""), str(req.get("prompt", ""))[:4000]
                if not valid_id(kind, id_) or not prompt: return self._send(400, json.dumps({"ok": False, "error": "잘못된 요청이에요"}))
                ext = save_asset(kind, id_, gemini_image(prompt))
                return self._send(200, json.dumps({"ok": True, "ext": ext}))
            return self._send(404, "{}")
        except Exception as e:
            self._send(502, json.dumps({"ok": False, "error": f"{type(e).__name__}: {e}"[:300]}, ensure_ascii=False))

    def log_message(self, *a):
        pass

if __name__ == "__main__":
    print(f"http://localhost:8000  (Gemini 그림 생성: {'켜짐' if GKEY else '꺼짐'})")
    ThreadingHTTPServer(("127.0.0.1", 8000), H).serve_forever()
